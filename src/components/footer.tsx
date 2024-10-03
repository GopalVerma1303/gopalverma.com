//@ts-nocheck
import Link from "next/link";
import GoBack from "@/components/go-back";
import CommentOn from "@/components/comment-on";

const Footer: React.FC = () => {
  return (
    <footer className="mt-0 mx-auto mb-6 w-full max-w-2xl mdx opacity-50">
      <div
        className="flex flex-col gap-8 slide-enter"
        style={{ "--enter-stage": 20 }}
      >
        <div>
          <CommentOn />
          <GoBack />
        </div>
        <span className="text-sm text-muted-foreground">
          <Link
            href="https://creativecommons.org/licenses/by-nc-sa/4.0/"
            target="_blank"
            rel="noopener noreferrer"
            className="prose-like-link"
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
