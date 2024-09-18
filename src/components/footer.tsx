import Link from "next/link";
import BlurFade from "@/components/magicui/blur-fade";

const Footer: React.FC = () => {
  return (
    <footer className="mt-10 mb-6 prose m-auto flex">
      <BlurFade delay={0.4}>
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
      </BlurFade>
    </footer>
  );
};

export default Footer;
