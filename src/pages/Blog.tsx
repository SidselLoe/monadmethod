import Navigation from "@/components/Navigation";
import Footer from "@/components/sections/Footer";
import BlogCard from "@/components/blog/BlogCard";
import { blogPosts } from "@/data/blogPosts";
import usePageMeta from "@/hooks/usePageMeta";
import NewsletterSignup from "@/components/NewsletterSignup";

const Blog = () => {
  usePageMeta(
    "Blog — Sidsel Løschenkohl | The Monad Method",
    "Writing on identity, state, and building from alignment.",
    { canonical: "https://www.monadmethod.com/blog", ogType: "website" }
  );

  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="h-16" />

      <section className="bg-background pt-[140px] pb-[60px] px-8">
        <div className="max-w-[1100px] mx-auto">
          <span className="text-[13px] font-bold tracking-[0.12em] uppercase text-mint">
            Blog
          </span>
          <h1 className="mt-6 text-4xl sm:text-5xl md:text-[68px] font-bold text-foreground leading-[1.1] tracking-[-0.5px]">
            Writing on identity, state, and building from alignment
          </h1>
          <NewsletterSignup className="mt-10" />
        </div>
      </section>

      <section className="bg-background px-8">
        <div className="max-w-[1100px] mx-auto">
          <div className="border-t-2 border-mint" />
        </div>
      </section>

      <section className="bg-surface py-[80px] px-8">
        <div className="max-w-[1100px] mx-auto grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <BlogCard key={post.href} post={post} />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
