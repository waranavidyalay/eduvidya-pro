import { Request, Response, NextFunction } from 'express';
import { Role } from '../types/auth.types';

/**
 * Create a middleware that requires specific roles
 * @param allowedRoles - Array of roles that are allowed to access the route
 */
export function requireRole(...allowedRoles: Role[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    // Check if user is authenticated
    if (!req.user) {
      res.status(401).json({
        success: false,
        error: {
          code: 'UNAUTHORIZED',
          message: 'Authentication required',
        },
      });
      return;
    }

    // Check if user's role is in allowed roles
    if (!allowedRoles.includes(req.user.role)) {
      res.status(403).json({
        success: false,
        error: {
          code: 'FORBIDDEN',
          message: `Access denied. Required roles: ${allowedRoles.join(', ')}`,
        },
      });
      return;
    }

    next();
  };
}

/**
 * Pre-built middleware for common role combinations
 */

// Require any authenticated user
export const requireAuth = requireRole(
  Role.STUDENT,
  Role.TUTOR,
  Role.PARENT,
  Role.SCHOOL,
  Role.ADMIN
);

// Require student role
export const requireStudent = requireRole(Role.STUDENT);

// Require tutor role
export const requireTutor = requireRole(Role.TUTOR);

// Require parent role
export const requireParent = requireRole(Role.PARENT);

// Require school role
export const requireSchool = requireRole(Role.SCHOOL);

// Require admin role
export const requireAdmin = requireRole(Role.ADMIN);

// Require tutor or admin (for tutor management features)
export const requireTutorOrAdmin = requireRole(Role.TUTOR, Role.ADMIN);

// Require student or parent (for parent-child features)
export const requireStudentOrParent = requireRole(Role.STUDENT, Role.PARENT);

// Require any role except admin (for most user features)
export const requireUser = requireRole(
  Role.STUDENT,
  Role.TUTOR,
  Role.PARENT,
  Role.SCHOOL
);
