"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.acceptInviteSchema = exports.resetPasswordSchema = exports.forgotPasswordSchema = exports.loginSchema = exports.signupSchema = void 0;
exports.signup = signup;
exports.login = login;
exports.logout = logout;
exports.me = me;
exports.forgotPassword = forgotPassword;
exports.resetPassword = resetPassword;
exports.acceptInvite = acceptInvite;
exports.checkVerificationStatus = checkVerificationStatus;
exports.resendVerification = resendVerification;
const zod_1 = require("zod");
const supabase_1 = require("../lib/supabase");
const prisma_1 = require("../lib/prisma");
exports.signupSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    password: zod_1.z.string().min(8),
    fullName: zod_1.z.string().min(1),
    phone: zod_1.z.string().optional(),
});
async function signup(req, res) {
    const { email, password, fullName, phone } = req.body;
    const { data: authData, error: authError } = await supabase_1.supabaseAdmin.auth.admin.createUser({
        email,
        password,
        email_confirm: false,
    });
    if (authError || !authData.user) {
        return res.status(400).json({ error: authError?.message ?? "Signup failed" });
    }
    try {
        const user = await prisma_1.prisma.user.create({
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
    }
    catch (dbError) {
        await supabase_1.supabaseAdmin.auth.admin.deleteUser(authData.user.id);
        console.error("Signup DB error:", dbError);
        return res.status(500).json({ error: "Signup failed, please try again" });
    }
}
exports.loginSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    password: zod_1.z.string().min(1),
});
async function login(req, res) {
    const { email, password } = req.body;
    const { data, error } = await supabase_1.supabaseAdmin.auth.signInWithPassword({
        email,
        password,
    });
    if (error || !data.session) {
        return res.status(401).json({ error: "Invalid email or password" });
    }
    const user = await prisma_1.prisma.user.findUnique({ where: { email } });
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
async function logout(req, res) {
    const authHeader = req.headers.authorization;
    const token = authHeader?.replace("Bearer ", "");
    if (!token) {
        return res.status(401).json({ error: "No token provided" });
    }
    const { error } = await supabase_1.supabaseAdmin.auth.admin.signOut(token);
    if (error) {
        console.error("Logout error:", error.message);
        return res.status(500).json({ error: "Logout failed" });
    }
    return res.status(200).json({ message: "Logged out successfully" });
}
async function me(req, res) {
    if (!req.user) {
        return res.status(401).json({ error: "Not authenticated" });
    }
    return res.status(200).json(req.user);
}
exports.forgotPasswordSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
});
async function forgotPassword(req, res) {
    const { email } = req.body;
    const { error } = await supabase_1.supabaseAdmin.auth.resetPasswordForEmail(email, {
        redirectTo: `${process.env.FRONTEND_URL}/reset-password`,
    });
    if (error) {
        console.error("Forgot password error:", error.message);
    }
    return res.status(200).json({
        message: "If an account exists with that email, a reset link has been sent.",
    });
}
exports.resetPasswordSchema = zod_1.z.object({
    accessToken: zod_1.z.string().min(1),
    newPassword: zod_1.z.string().min(8),
});
async function resetPassword(req, res) {
    const { accessToken, newPassword } = req.body;
    const { data: userData, error: verifyError } = await supabase_1.supabaseAdmin.auth.getUser(accessToken);
    if (verifyError || !userData.user) {
        return res.status(401).json({ error: "Invalid or expired reset token" });
    }
    const { error } = await supabase_1.supabaseAdmin.auth.admin.updateUserById(userData.user.id, {
        password: newPassword,
    });
    if (error) {
        return res.status(400).json({ error: error.message });
    }
    return res.status(200).json({ message: "Password updated successfully" });
}
exports.acceptInviteSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    password: zod_1.z.string().min(8),
});
async function acceptInvite(req, res) {
    const { email, password } = req.body;
    const dbUser = await prisma_1.prisma.user.findUnique({ where: { email } });
    if (!dbUser) {
        return res.status(404).json({ error: "No pending invite found for this email" });
    }
    const { error: passwordError } = await supabase_1.supabaseAdmin.auth.admin.updateUserById(dbUser.id, {
        password,
        email_confirm: false,
    });
    if (passwordError) {
        return res.status(400).json({ error: passwordError.message });
    }
    await prisma_1.prisma.user.update({
        where: { id: dbUser.id },
        data: { emailVerified: true },
    });
    if (dbUser.role === "PROPERTY_MANAGER") {
        await prisma_1.prisma.propertyManager.updateMany({
            where: { userId: dbUser.id, status: "PENDING" },
            data: { status: "ACTIVE" },
        });
    }
    const { data: sessionData, error: signInError } = await supabase_1.supabaseAdmin.auth.signInWithPassword({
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
async function checkVerificationStatus(req, res) {
    if (!req.user) {
        return res.status(401).json({ error: "Not authenticated" });
    }
    const { data, error } = await supabase_1.supabaseAdmin.auth.admin.getUserById(req.user.id);
    if (error || !data.user) {
        return res.status(500).json({ error: "Failed to check verification status" });
    }
    const isVerified = !!data.user.email_confirmed_at;
    if (isVerified) {
        await prisma_1.prisma.user.update({
            where: { id: req.user.id },
            data: { emailVerified: true },
        });
    }
    return res.status(200).json({ emailVerified: isVerified });
}
async function resendVerification(req, res) {
    if (!req.user) {
        return res.status(401).json({ error: "Not authenticated" });
    }
    const { data, error } = await supabase_1.supabaseAdmin.auth.admin.getUserById(req.user.id);
    if (error || !data.user) {
        return res.status(500).json({ error: "Failed to look up user" });
    }
    if (data.user.email_confirmed_at) {
        return res.status(200).json({ message: "Email is already verified", alreadyVerified: true });
    }
    if (!data.user.email) {
        return res.status(400).json({ error: "No email on file for this account" });
    }
    const { error: resendError } = await supabase_1.supabaseAdmin.auth.resend({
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
