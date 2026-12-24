import Image from "next/image";
import { notFound } from "next/navigation";
import { blogPosts } from "../articles";
import styles from "@/app/styles/blog.module.css";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) return {};

  return {
    title: `${post.title} | طلوع زندگی`,
    description: post.excerpt,
    keywords: post.keywords || [
      "کمپ ترک اعتیاد",
      "کمپ ترک اعتیاد تهران",
      "طلوع زندگی",
    ],
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.coverImage }],
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    keywords: (post.keywords || []).join(", "),
    image: `https://toloozendegi.ir${post.coverImage}`,
    author: {
      "@type": "Organization",
      name: "کمپ ترک اعتیاد طلوع زندگی",
    },
    publisher: {
      "@type": "Organization",
      name: "طلوع زندگی",
      logo: {
        "@type": "ImageObject",
        url: "https://toloozendegi.ir/image/logo.webp",
      },
    },
  };

  return (
    <main className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <article className={styles.container}>
        <header className={styles.articleHeader}>
          <div className={styles.meta}>
            <span>{post.publishedAt}</span>
            <span>•</span>
            <span>نویسنده: {post.author}</span>
          </div>
          <h1 className={styles.articleTitle}>{post.title}</h1>
        </header>

        <div className={styles.articleImageWrapper}>
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            priority
            sizes="100vw"
            style={{ objectFit: "cover" }}
          />
        </div>

        <div className={styles.articleBody}>
          <div dangerouslySetInnerHTML={{ __html: post.content }} />

          <div className={styles.ctaBox}>
            <h3>نیاز به مشاوره رایگان درباره شرایط درمان یا پذیرش دارید؟</h3>
            <p>
              کارشناسان ما به صورت ۲۴ ساعته آماده پاسخگویی و راهنمایی شما هستند.
            </p>
            <a
              href="tel:09122268806"
              className={styles.ctaButton}
              data-analytics-location="blog_article_cta"
            >
              تماس و مشاوره رایگان: ۰۹۱۲۲۲۶۸۸۰۶
            </a>
          </div>
        </div>
      </article>
    </main>
  );
}
