import CatLogo from "@/components/CatLogo";

export default function Footer() {
    return (
        <footer className="mt-20 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 pb-8 text-sm text-muted">
            <div className="flex items-center gap-3">
                <span className="font-medium text-ink">Elva Wang</span>
                <span>© {new Date().getFullYear()}</span>
            </div>
            <p>Built with curiosity, a lot of coffee and one sleepy cat.</p>
        </footer>
    );
}