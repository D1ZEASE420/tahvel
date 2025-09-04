import { InertiaLinkProps } from '@inertiajs/vue3';
import type { LucideIcon } from 'lucide-vue-next';

export interface Auth {
    user: User;
}

export interface BreadcrumbItem {
    title: string;
    href: string;
}

export interface NavItem {
    title: string;
    href: NonNullable<InertiaLinkProps['href']>;
    icon?: LucideIcon;
    isActive?: boolean;
}

export type AppPageProps<T extends Record<string, unknown> = Record<string, unknown>> = T & {
    name: string;
    quote: { message: string; author: string };
    auth: Auth;
    sidebarOpen: boolean;
};

export interface User {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
}

export type BreadcrumbItemType = BreadcrumbItem;

export interface UserContext {
    id: number;
    basic: boolean;
    secondary: boolean;
    vocational: boolean;
    higher: boolean;
    doctoral: boolean;
    letterGrades: boolean;
    withoutEkis: boolean;
    hasPinalCertificateNr: boolean;
    hmodules: boolean;
    ehisSchool: string;
    timetableType: string;
    logo: string; // base64 string
  }
  
  interface UserData {
    name: string;
    user: number;
    person: number;
    student: number;
    teacher: number | null;
    teacherUuid: string | null;
    studentGroupId: number;
    roleCode: string;
    school: School;
  }
  
