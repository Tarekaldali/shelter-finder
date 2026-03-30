import { DefaultRole, Permission } from "@/types/auth";

export const ALL_PERMISSIONS: Permission[] = [
  "blog.create",
  "blog.edit",
  "blog.delete",
  "news.create",
  "news.edit",
  "news.delete",
  "project.create",
  "project.edit",
  "project.delete",
  "project.view_submissions",
  "content.edit",
  "contact.view",
  "user.manage",
];

export const ROLE_DEFAULT_PERMISSIONS: Record<DefaultRole, Permission[]> = {
  admin: ALL_PERMISSIONS,
  editor: [
    "blog.create",
    "blog.edit",
    "blog.delete",
    "news.create",
    "news.edit",
    "news.delete",
  ],
  manager: [
    "project.create",
    "project.edit",
    "project.delete",
    "project.view_submissions",
  ],
  landlord: [
    "project.create",
    "project.edit",
    "project.delete",
    "project.view_submissions",
  ],
  tenant: [],
};

export const BUILT_IN_ROLES = Object.keys(
  ROLE_DEFAULT_PERMISSIONS,
) as DefaultRole[];

export function normalizeRoleName(role: string) {
  return role.trim().toLowerCase();
}

export function isBuiltInRole(role: string): role is DefaultRole {
  return BUILT_IN_ROLES.includes(normalizeRoleName(role) as DefaultRole);
}

export const DASHBOARD_ROUTE_PERMISSIONS: Array<{
  prefix: string;
  permission?: Permission;
}> = [
  { prefix: "/dashboard/users", permission: "user.manage" },
  { prefix: "/dashboard/content", permission: "content.edit" },
  { prefix: "/dashboard/contacts", permission: "contact.view" },
  {
    prefix: "/dashboard/submissions",
    permission: "project.view_submissions",
  },
  { prefix: "/dashboard/blogs", permission: "blog.edit" },
  { prefix: "/dashboard/news", permission: "news.edit" },
  { prefix: "/dashboard/projects", permission: "project.edit" },
];

export function hasPermission(
  user:
    | {
        role?: string;
        permissions?: Permission[];
      }
    | null
    | undefined,
  permission: Permission,
) {
  if (!user) {
    return false;
  }

  if (user.role && normalizeRoleName(user.role) === "admin") {
    return true;
  }

  return Boolean(user.permissions?.includes(permission));
}

export function getRolePermissions(role: string) {
  if (!role) {
    return [];
  }

  const normalizedRole = normalizeRoleName(role);

  if (!isBuiltInRole(normalizedRole)) {
    return [];
  }

  return ROLE_DEFAULT_PERMISSIONS[normalizedRole];
}

export function canAccessDashboard(
  user:
    | {
        role?: string;
        permissions?: Permission[];
      }
    | null
    | undefined,
) {
  if (!user) {
    return false;
  }

  if (user.role && normalizeRoleName(user.role) === "admin") {
    return true;
  }

  return [
    "project.create",
    "project.edit",
    "project.delete",
    "project.view_submissions",
    "blog.edit",
    "news.edit",
    "content.edit",
    "contact.view",
    "user.manage",
  ].some((permission) => user.permissions?.includes(permission as Permission));
}
