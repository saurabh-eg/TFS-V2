import ResetPasswordForm from "./ResetPasswordForm.tsx";

type ResetPasswordPageProps = {
    searchParams?: {
        token?: string | string[];
    };
};

export default function ResetPasswordPage({ searchParams }: ResetPasswordPageProps) {
    const token = Array.isArray(searchParams?.token)
        ? searchParams?.token[0] || ""
        : searchParams?.token || "";

    return <ResetPasswordForm token={token} />;
}