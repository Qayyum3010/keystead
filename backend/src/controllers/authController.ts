import type { Request, Response } from "express";
import { z } from "zod";
import { supabaseAdmin } from "../lib/supabase";
import { prisma } from "../lib/prisma";

export const signupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  fullName: z.string().min(1),
  phone: z.string().optional(),
});

export async function signup(req: Request, res: Response) {
  const { email, password, fullName, phone } = req.body as z.infer<typeof signupSchema>;

  const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
    email,
    password,
    email_confirm: false,
  });

  if (authError || !authData.user) {
    return res.status(400).json({ error: authError?.message ?? "Signup failed" });
  }

  try {
    const user = await prisma.user.create({
      data: {
        id: authData.user.id,
        email,
        passwordHash: "managed-by-supabase-auth",
        fullName,
        phone,
        role: "LANDLORD",
      },
    });

    return res.status(201).json({
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      role: user.role,
    });
  } catch (dbError) {
    await supabaseAdmin.auth.admin.deleteUser(authData.user.id);
    console.error("Signup DB error:", dbError);
    return res.status(500).json({ error: "Signup failed, please try again" });
  }
}

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export async function login(req: Request, res: Response) {
  const { email, password } = req.body as z.infer<typeof loginSchema>;

  const { data, error } = await supabaseAdmin.auth.signInWithPassword({
    email,
    password,
  });

  if (error || !data.session) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return res.status(404).json({ error: "User not found in database" });
  }

  return res.status(200).json({
    accessToken: data.session.access_token,
    refreshToken: data.session.refresh_token,
    user: {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      role: user.role,
    },
  });
}

export async function logout(req: Request, res: Response) {
  const authHeader = req.headers.authorization;
  const token = authHeader?.replace("Bearer ", "");

  if (!token) {
    return res.status(401).json({ error: "No token provided" });
  }

  const { error } = await supabaseAdmin.auth.admin.signOut(token);

  if (error) {
    console.error("Logout error:", error.message);
    return res.status(500).json({ error: "Logout failed" });
  }

  return res.status(200).json({ message: "Logged out successfully" });
}

export async function me(req: Request, res: Response) {
  if (!req.user) {
    return res.status(401).json({ error: "Not authenticated" });
  }
  return res.status(200).json(req.user);
}

export const forgotPasswordSchema = z.object({
  email: z.string().email(),
});

export async function forgotPassword(req: Request, res: Response) {
  const { email } = req.body as z.infer<typeof forgotPasswordSchema>;

  const { error } = await supabaseAdmin.auth.resetPasswordForEmail(email, {
    redirectTo: `${process.env.FRONTEND_URL}/reset-password`,
  });

  if (error) {
    console.error("Forgot password error:", error.message);
  }

  return res.status(200).json({
    message: "If an account exists with that email, a reset link has been sent.",
  });
}

export const resetPasswordSchema = z.object({
  accessToken: z.string().min(1),
  newPassword: z.string().min(8),
});

export async function resetPassword(req: Request, res: Response) {
  const { accessToken, newPassword } = req.body as z.infer<typeof resetPasswordSchema>;

  const { data: userData, error: verifyError } =
    await supabaseAdmin.auth.getUser(accessToken);
  if (verifyError || !userData.user) {
    return res.status(401).json({ error: "Invalid or expired reset token" });
  }

  const { error } = await supabaseAdmin.auth.admin.updateUserById(userData.user.id, {
    password: newPassword,
  });

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  return res.status(200).json({ message: "Password updated successfully" });
}

export const acceptInviteSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export async function acceptInvite(req: Request, res: Response) {
  const { email, password } = req.body as z.infer<typeof acceptInviteSchema>;

  const dbUser = await prisma.user.findUnique({ where: { email } });
  if (!dbUser) {
    return res.status(404).json({ error: "No pending invite found for this email" });
  }

  const { error: passwordError } = await supabaseAdmin.auth.admin.updateUserById(
    dbUser.id,
    {
      password,
      email_confirm: false,
    },
  );

  if (passwordError) {
    return res.status(400).json({ error: passwordError.message });
  }

  await prisma.user.update({
    where: { id: dbUser.id },
    data: { emailVerified: true },
  });

  if (dbUser.role === "PROPERTY_MANAGER") {
    await prisma.propertyManager.updateMany({
      where: { userId: dbUser.id, status: "PENDING" },
      data: { status: "ACTIVE" },
    });
  }

  const { data: sessionData, error: signInError } =
    await supabaseAdmin.auth.signInWithPassword({
      email,
      password,
    });

  if (signInError || !sessionData.session) {
    return res
      .status(500)
      .json({ error: "Account activated but sign-in failed, please log in manually" });
  }

  return res.status(200).json({
    accessToken: sessionData.session.access_token,
    refreshToken: sessionData.session.refresh_token,
    user: {
      id: dbUser.id,
      email: dbUser.email,
      fullName: dbUser.fullName,
      role: dbUser.role,
    },
  });
}

export async function checkVerificationStatus(req: Request, res: Response) {
  if (!req.user) {
    return res.status(401).json({ error: "Not authenticated" });
  }

  const { data, error } = await supabaseAdmin.auth.admin.getUserById(req.user.id);
  if (error || !data.user) {
    return res.status(500).json({ error: "Failed to check verification status" });
  }

  const isVerified = !!data.user.email_confirmed_at;

  if (isVerified) {
    await prisma.user.update({
      where: { id: req.user.id },
      data: { emailVerified: true },
    });
  }

  return res.status(200).json({ emailVerified: isVerified });
}

export async function resendVerification(req: Request, res: Response) {
  if (!req.user) {
    return res.status(401).json({ error: "Not authenticated" });
  }

  const { data, error } = await supabaseAdmin.auth.admin.getUserById(req.user.id);
  if (error || !data.user) {
    return res.status(500).json({ error: "Failed to look up user" });
  }

  if (data.user.email_confirmed_at) {
    return res
      .status(200)
      .json({ message: "Email is already verified", alreadyVerified: true });
  }

  if (!data.user.email) {
    return res.status(400).json({ error: "No email on file for this account" });
  }

  const { error: resendError } = await supabaseAdmin.auth.resend({
    type: "signup",
    email: data.user.email,
  });

  if (resendError) {
    // Supabase rate-limits resends (429) — surface as a friendly message rather than a raw error
    console.error("Resend verification error:", resendError.message);
    return res.status(429).json({
      error: "Please wait a bit before requesting another verification email.",
    });
  }

  return res.status(200).json({ message: "Verification email resent." });
}

export const updateProfileSchema = z.object({
  fullName: z.string().min(1).optional(),
  phone: z.string().optional(),
  emergencyContactName: z.string().optional(),
  emergencyContactPhone: z.string().optional(),
});

export async function updateProfile(req: Request, res: Response) {
  if (!req.user) return res.status(401).json({ error: "Not authenticated" });
  const data = req.body as z.infer<typeof updateProfileSchema>;

  const user = await prisma.user.update({
    where: { id: req.user.id },
    data,
  });

  return res.status(200).json({
    user: {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      phone: user.phone,
      emergencyContactName: user.emergencyContactName,
      emergencyContactPhone: user.emergencyContactPhone,
      role: user.role,
    },
  });
}
export const changePasswordSchema = z.object({
  newPassword: z.string().min(8),
});

export async function changePassword(req: Request, res: Response) {
  if (!req.user) return res.status(401).json({ error: "Not authenticated" });
  const { newPassword } = req.body as z.infer<typeof changePasswordSchema>;

  const { error } = await supabaseAdmin.auth.admin.updateUserById(req.user.id, {
    password: newPassword,
  });

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  return res.status(200).json({ message: "Password updated successfully" });
}
