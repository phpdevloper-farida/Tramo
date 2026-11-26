import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { 
  ArrowLeft, CheckCircle2, ArrowRight, Calendar, Clock, 
  Share2, Check, Bookmark, ChevronRight
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import Reveal from '../components/motion/Reveal';
import { blogPosts } from '../data/blogData';
import styles from './BlogPost.module.css';

export default function BlogPost() {
  const { slug } = useParams();
  const [copiedLink, setCopiedLink] = useState(false);

  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return <Navigate to="/blogs" replace />;
  }

  // Related articles (excluding current article)
  const relatedPosts = blogPosts
    .filter((p) => p.id !== post.id)
    .slice(0, 3);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  return (
    <div className={styles.pageWrapper}>
      <SeoHead 
        title={`${post.title} — Tramo Insights`}
        description={post.excerpt}
      />

      {/* =========================================================================
          SECTION 01: BREADCRUMB & HEADER
          ========================================================================= */}
      <section className={styles.articleHeaderSection}>
        <div className="site-container max-w-4xl mx-auto">
          
          {/* Breadcrumb Navigation */}
          <nav className={styles.breadcrumbNav} aria-label="Breadcrumb">
            <Link to="/" className={styles.breadcrumbLink}>Home</Link>
            <ChevronRight className={styles.breadcrumbChevron} />
            <Link to="/blogs" className={styles.breadcrumbLink}>Blogs</Link>
            <ChevronRight className={styles.breadcrumbChevron} />
            <span className={styles.breadcrumbActive}>{post.category}</span>
          </nav>

          <Reveal direction="up" delay={30}>
            <div className={styles.headerBadgeRow}>
              <span className={styles.categoryBadge}>
                {post.category}
              </span>
              <span className={styles.headerDot}>•</span>
              <span className={styles.readTimeText}>
                <Clock style={{ width: 13, height: 13 }} />
                {post.readTime}
              </span>
            </div>

            <h1 className={styles.articleHeadline}>
              {post.title}
            </h1>

            <p className={styles.articleExcerptLead}>
              {post.excerpt}
            </p>

            <div className={styles.authorBar}>
              <div className={styles.authorInfo}>
                <div className={styles.authorAvatar}>T</div>
                <div>
                  <span className={styles.authorName}>{post.author}</span>
                  <span className={styles.publishDate}>
                    <Calendar style={{ width: 12, height: 12 }} />
                    Published on {post.date}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleShare}
                className={styles.shareBtn}
                aria-label="Share article"
              >
                {copiedLink ? (
                  <>
                    <Check style={{ width: 14, height: 14, color: '#34d399' }} />
                    <span>Link Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 style={{ width: 14, height: 14 }} />
                    <span>Share</span>
                  </>
                )}
              </button>
            </div>
          </Reveal>

        </div>
      </section>

      {/* =========================================================================
          SECTION 02: HERO VISUAL IMAGE BANNER
          ========================================================================= */}
      <section className={styles.visualBannerSection}>
        <div className="site-container max-w-4xl mx-auto">
          <div className={styles.heroImageContainer}>
            <img 
              src={post.image} 
              alt={post.title} 
              className={styles.heroImage}
            />
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 03: ARTICLE BODY & TAKEAWAYS
          ========================================================================= */}
      <section className={styles.contentSection}>
        <div className="site-container max-w-3xl mx-auto">
          
          {/* Key Strategic Takeaways Box */}
          {post.keyTakeaways && post.keyTakeaways.length > 0 && (
            <div className={styles.keyTakeawaysBox}>
              <div className={styles.takeawaysHeader}>
                <Bookmark style={{ width: 16, height: 16, color: 'var(--brand-red)' }} />
                <h3 className={styles.takeawaysTitle}>Key Research Takeaways</h3>
              </div>
              <div className={styles.takeawaysList}>
                {post.keyTakeaways.map((kt, idx) => (
                  <div key={idx} className={styles.takeawayItem}>
                    <CheckCircle2 style={{ width: 16, height: 16, color: 'var(--brand-red)', flexShrink: 0, marginTop: 2 }} />
                    <span>{kt}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Render Parsed Markdown Body */}
          <div className={styles.articleBody}>
            {post.content.split('\n\n').map((block, idx) => {
              const trimmed = block.trim();
              if (!trimmed) return null;

              if (trimmed.startsWith('### ')) {
                return (
                  <h2 key={idx} className={styles.bodyH2}>
                    {trimmed.replace('### ', '')}
                  </h2>
                );
              }
              if (trimmed.startsWith('## ')) {
                return (
                  <h2 key={idx} className={styles.bodyH2}>
                    {trimmed.replace('## ', '')}
                  </h2>
                );
              }
              if (trimmed.startsWith('1. ') || trimmed.startsWith('- ') || trimmed.startsWith('• ')) {
                const lines = trimmed.split('\n');
                return (
                  <ul key={idx} className={styles.bodyList}>
                    {lines.map((line, lIdx) => (
                      <li key={lIdx}>
                        {line.replace(/^(\d+\.\s+|-|\u2022)\s*/, '')}
                      </li>
                    ))}
                  </ul>
                );
              }

              return (
                <p key={idx} className={styles.bodyParagraph}>
                  {trimmed}
                </p>
              );
            })}
          </div>

          {/* Topic Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className={styles.tagsContainer}>
              <span className={styles.tagsLabel}>TOPICS:</span>
              <div className={styles.tagsList}>
                {post.tags.map((tag, idx) => (
                  <span key={idx} className={styles.tagPill}>
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Back to Blogs Bar */}
          <div className={styles.backToBlogsBar}>
            <Link to="/blogs" className="btn btn-secondary btn-md">
              <ArrowLeft style={{ width: 14, height: 14 }} />
              <span>Back to All Articles</span>
            </Link>

            <button
              type="button"
              onClick={handleShare}
              className={styles.bottomShareBtn}
            >
              <Share2 style={{ width: 14, height: 14 }} />
              <span>{copiedLink ? 'Link Copied!' : 'Share Article'}</span>
            </button>
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 04: CONTINUE EXPLORING (RELATED ARTICLES)
          ========================================================================= */}
      <section className={styles.relatedSection}>
        <div className="site-container max-w-4xl mx-auto">
          <div className={styles.relatedHeader}>
            <h2 className={styles.relatedTitle}>Continue Exploring</h2>
            <span className={styles.relatedSub}>More insights from Tramo research</span>
          </div>

          <div className={styles.relatedGrid}>
            {relatedPosts.map((rel) => (
              <article key={rel.id} className={styles.relatedCard}>
                <Link to={`/blogs/${rel.slug}`} className={styles.relatedVisualLink} tabIndex={-1}>
                  <div className={styles.relatedImageContainer}>
                    <img 
                      src={rel.image} 
                      alt={rel.title} 
                      className={styles.relatedImg}
                      loading="lazy"
                    />
                    <span className={styles.relatedCatBadge}>
                      {rel.category}
                    </span>
                  </div>
                </Link>

                <div className={styles.relatedCardBody}>
                  <span className={styles.relatedDate}>{rel.date}</span>
                  <Link to={`/blogs/${rel.slug}`} className={styles.relatedTitleLink}>
                    <h3 className={styles.relatedCardTitle}>{rel.title}</h3>
                  </Link>
                  <Link to={`/blogs/${rel.slug}`} className={styles.relatedReadLink}>
                    <span>Read Article</span>
                    <ArrowRight style={{ width: 13, height: 13 }} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
