//@ts-nocheck
import Link from "next/link";
import GoBack from "@/components/go-back";

const Footer: React.FC = () => {
  return (
    <footer className="mt-10 mx-auto mb-6 w-full max-w-2xl mdx">
      <div
        className="flex flex-col gap-8 slide-enter"
        style={{ "--enter-stage": 20 }}
      >
        <GoBack />
        <span className="text-sm text-muted-foreground/50">
          <Link
            href="https://creativecommons.org/licenses/by-nc-sa/4.0/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-inherit"
          >
            CC BY-NC-SA 4.0
          </Link>{" "}
          2024-PRESENT © Gopal Verma
        </span>
        <div className="flex-auto" />
      </div>
    </footer>
  );
};

export default Footer;
