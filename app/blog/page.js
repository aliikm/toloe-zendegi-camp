import Link from "next/link";
import Image from "next/image";
import { blogPosts } from "./articles";
import styles from "@/app/styles/blog.module.css";

export const metadata = {
  title: "مقالات و دانستنی‌های درمان اعتیاد | کمپ طلوع زندگی",
  description:
    "مجموعه مقالات آموزشی و کاربردی درباره شرایط پذیرش، انواع روش‌های ترک اعتیاد، راهنمای خانواده‌ها و شناخت مواد محرک و صنعتی.",
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogListPage() {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>آموزش و آگاهی</span>
          <h1 className={styles.title}>مقالات و راهنمای درمان اعتیاد</h1>
          <p className={styles.description}>
            اطلاعات موثق، نکات کاربردی و راهنمایی‌های تخصصی برای مراجعان و
            خانواده‌ها در مسیر بازیابی سلامت و آرامش.
          </p>
        </header>

        <div className={styles.grid}>
          {blogPosts.map((post) => (
            <article key={post.id} className={styles.card}>
              <div className={styles.cardImageWrapper}>
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  style={{ objectFit: "cover" }}
                />
              </div>

              <div className={styles.cardContent}>
                <div className={styles.meta}>
                  <span>{post.publishedAt}</span>
                  <span>•</span>
                  <span>زمان مطالعه: {post.readingTime}</span>
                </div>

                <h2 className={styles.cardTitle}>
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>

                <p className={styles.cardExcerpt}>{post.excerpt}</p>

                <Link href={`/blog/${post.slug}`} className={styles.readMore}>
                  مطالعه کامل مقاله ←
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
