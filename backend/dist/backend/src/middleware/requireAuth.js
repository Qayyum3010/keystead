"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireAuth = requireAuth;
const supabase_1 = require("../lib/supabase");
const prisma_1 = require("../lib/prisma");
/* eslint-enable @typescript-eslint/no-namespace */
async function requireAuth(req, res, next) {
    const authHeader = req.headers.authorization;
    const token = authHeader?.replace("Bearer ", "");
    if (!token) {
        return res.status(401).json({ error: "No token provided" });
    }
    const { data, error } = await supabase_1.supabaseAdmin.auth.getUser(token);
    if (error || !data.user) {
        return res.status(401).json({ error: "Invalid or expired token" });
    }
    const dbUser = await prisma_1.prisma.user.findUnique({ where: { id: data.user.id } });
    if (!dbUser) {
        return res.status(404).json({ error: "User not found in database" });
    }
    req.user = {
        id: dbUser.id,
        email: dbUser.email,
        fullName: dbUser.fullName,
        role: dbUser.role,
    };
    next();
}
