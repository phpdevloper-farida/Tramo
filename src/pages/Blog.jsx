import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { 
  Search, ArrowRight, Clock, Calendar, 
  TrendingUp, ArrowUpRight
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import Reveal from '../components/motion/Reveal';
import { blogPosts, blogCategories } from '../data/blogData';
import styles from './Blog.module.css';

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const gridRef = useRef(null);

  // Featured article (first featured post or first article in array)
  const featuredPost = blogPosts.find((p) => p.featured) || blogPosts[0];

  // Filtered articles list
  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (post.tags && post.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())));
    return matchesCategory && matchesSearch;
  });

  // Recent posts for sidebar/editorial strip
  const recentPosts = blogPosts.slice(0, 4);

  // GSAP animation on category change or search filter
  useEffect(() => {
    if (!gridRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        gridRef.current.querySelectorAll(`.${styles.articleCard}`),
        {
          opacity: 0,
          y: 16,
          scale: 0.99
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.35,
          stagger: 0.04,
          ease: 'power2.out'
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [selectedCategory, searchQuery]);

  return (
    <div className={styles.pageWrapper}>
      <SeoHead 
        title="Tramo Insights — Ideas Shaping the Future of Digital Finance"
        description="Explore perspectives, insights and practical knowledge around digital payments, financial infrastructure, credit, banking technology and India's evolving fintech ecosystem."
      />

      {/* =========================================================================
          SECTION 01: EDITORIAL HERO HEADER
          ========================================================================= */}
      <section className={styles.heroSection}>
        <div className="site-container">
          <Reveal direction="up" delay={40}>
            <div className={styles.heroContentCenter}>
              <h1 className={styles.pageTitle}>
                Ideas Shaping the Future of Digital Finance.
              </h1>

              <p className={styles.pageSubtitle}>
                Explore perspectives, insights and practical knowledge around digital payments, financial infrastructure, credit, banking technology and India's evolving fintech ecosystem.
              </p>

              {/* Live Search Input */}
              <div className={styles.searchContainer}>
                <Search className={styles.searchIcon} />
                <input
                  type="text"
                  placeholder="Search by topic, keyword, or technology (e.g. AePS, BBPS, Credit, API)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={styles.searchInput}
                  aria-label="Search articles"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className={styles.clearSearchBtn}
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =========================================================================
          SECTION 02: FEATURED ARTICLE SPOTLIGHT (When no active search filter)
          ========================================================================= */}
      {!searchQuery && selectedCategory === 'All' && featuredPost && (
        <section className={styles.featuredSection}>
          <div className="site-container">
            <Reveal direction="up" delay={60}>
              <div className={styles.featuredCard}>
                
                {/* Featured Visual Image Banner */}
                <div className={styles.featuredImageWrapper}>
                  <img 
                    src={featuredPost.image} 
                    alt={featuredPost.title} 
                    className={styles.featuredImg}
                    loading="eager"
                  />
                  <div className={styles.featuredImageOverlay}>
                    <span className={styles.featuredBadge}>FEATURED ARTICLE</span>
                  </div>
                </div>

                {/* Featured Content Details */}
                <div className={styles.featuredContent}>
                  <div className={styles.featuredMetaRow}>
                    <span className={styles.categoryTag}>
                      {featuredPost.category}
                    </span>
                    <span className={styles.metaDivider}>•</span>
                    <span className={styles.dateMeta}>
                      <Calendar style={{ width: 13, height: 13 }} />
                      {featuredPost.date}
                    </span>
                    <span className={styles.metaDivider}>•</span>
                    <span className={styles.readTimeMeta}>
                      <Clock style={{ width: 13, height: 13 }} />
                      {featuredPost.readTime}
                    </span>
                  </div>

                  <Link to={`/blogs/${featuredPost.slug}`} className={styles.featuredTitleLink}>
                    <h2 className={styles.featuredTitle}>
                      {featuredPost.title}
                    </h2>
                  </Link>

                  <p className={styles.featuredExcerpt}>
                    {featuredPost.excerpt}
                  </p>

                  <div className={styles.featuredFooter}>
                    <span className={styles.authorMeta}>
                      By {featuredPost.author}
                    </span>

                    <Link to={`/blogs/${featuredPost.slug}`} className="btn btn-primary btn-md">
                      <span>Read Article</span>
                      <ArrowRight style={{ width: 15, height: 15 }} />
                    </Link>
                  </div>
                </div>

              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* =========================================================================
          SECTION 03: CATEGORY FILTER TABS & ARTICLES GRID
          ========================================================================= */}
      <section className={styles.articlesSection}>
        <div className="site-container">
          
          {/* Category Filter Pills */}
          <div className={styles.categoryFiltersWrapper}>
            <div className={styles.categoryPillsList} role="tablist" aria-label="Article Categories">
              {blogCategories.map((cat) => {
                const isActive = selectedCategory === cat;
                const count = cat === 'All' 
                  ? blogPosts.length 
                  : blogPosts.filter((p) => p.category === cat).length;

                return (
                  <button
                    key={cat}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(cat)}
                    className={`${styles.catBtn} ${isActive ? styles.catBtnActive : ''}`}
                  >
                    <span>{cat}</span>
                    <span className={styles.catCountBadge}>{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Results Summary */}
          {(selectedCategory !== 'All' || searchQuery) && (
            <div className={styles.filterStatusRow}>
              <span className={styles.statusText}>
                Showing <strong>{filteredPosts.length}</strong> article{filteredPosts.length === 1 ? '' : 's'} 
                {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
                {searchQuery ? ` matching "${searchQuery}"` : ''}
              </span>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className={styles.resetFiltersBtn}
              >
                Reset Filter
              </button>
            </div>
          )}

          {/* Articles 3-Column Grid */}
          {filteredPosts.length > 0 ? (
            <div className={styles.articlesGrid} ref={gridRef}>
              {filteredPosts.map((post) => (
                <article key={post.id} className={styles.articleCard}>
                  
                  {/* Article Card Real Image Header */}
                  <Link to={`/blogs/${post.slug}`} className={styles.cardMediaLink} tabIndex={-1}>
                    <div className={styles.cardImageWrapper}>
                      <img 
                        src={post.image} 
                        alt={post.title} 
                        className={styles.cardImg}
                        loading="lazy"
                      />
                      <span className={styles.cardCategoryBadge}>
                        {post.category}
                      </span>
                    </div>
                  </Link>

                  {/* Article Card Body */}
                  <div className={styles.cardBody}>
                    <div className={styles.cardMetaRow}>
                      <span className={styles.cardDate}>
                        <Calendar style={{ width: 12, height: 12 }} />
                        {post.date}
                      </span>
                      <span className={styles.metaDivider}>•</span>
                      <span className={styles.cardReadTime}>
                        <Clock style={{ width: 12, height: 12 }} />
                        {post.readTime}
                      </span>
                    </div>

                    <Link to={`/blogs/${post.slug}`} className={styles.cardTitleLink}>
                      <h3 className={styles.cardTitle}>
                        {post.title}
                      </h3>
                    </Link>

                    <p className={styles.cardExcerpt}>
                      {post.excerpt}
                    </p>

                    <div className={styles.cardFooter}>
                      <Link to={`/blogs/${post.slug}`} className={styles.cardReadMoreBtn}>
                        <span>Read More</span>
                        <ArrowRight className={styles.readMoreArrow} />
                      </Link>
                    </div>
                  </div>

                </article>
              ))}
            </div>
          ) : (
            <div className={styles.noResultsBox}>
              <p className={styles.noResultsTitle}>No articles found matching your criteria</p>
              <p className={styles.noResultsSub}>Try adjusting your search query or switching categories.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="btn btn-secondary btn-md"
                style={{ marginTop: '1rem' }}
              >
                <span>View All Articles</span>
              </button>
            </div>
          )}

        </div>
      </section>

      {/* =========================================================================
          SECTION 04: RECENT & TRENDING PERSPECTIVES STRIP
          ========================================================================= */}
      <section className={styles.trendingSection}>
        <div className="site-container">
          <div className={styles.trendingHeader}>
            <div className={styles.trendingTitleGroup}>
              <TrendingUp style={{ width: 18, height: 18, color: 'var(--brand-red)' }} />
              <h2 className={styles.trendingHeading}>Recent Research Perspectives</h2>
            </div>
            <span className={styles.trendingSub}>Curated directly from our technology & strategy desks</span>
          </div>

          <div className={styles.trendingGrid}>
            {recentPosts.map((item, idx) => (
              <Link key={item.id} to={`/blogs/${item.slug}`} className={styles.trendingItem}>
                <div className={styles.trendingIndex}>0{idx + 1}</div>
                <div className={styles.trendingInfo}>
                  <span className={styles.trendingCategory}>{item.category}</span>
                  <h4 className={styles.trendingTitle}>{item.title}</h4>
                  <div className={styles.trendingDateRow}>
                    <span>{item.date}</span>
                    <span className={styles.trendingArrow}>
                      <ArrowUpRight style={{ width: 14, height: 14 }} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 05: DEVELOPER PLATFORM & KNOWLEDGE CTA
          ========================================================================= */}
      <section className={styles.bottomCtaSection}>
        <div className="site-container">
          <div className={styles.bottomCtaBox}>
            <span className={styles.heroEyebrow}>START INTEGRATING</span>
            <h2 className={styles.bottomCtaTitle}>
              Turn Financial Ideas into Live Production Rails.
            </h2>
            <p className={styles.bottomCtaDesc}>
              Ready to deploy high-concurrency payment aggregation, BBPS utility billers, or biometric cash points? Connect with our developer engineering desk.
            </p>
            <div className={styles.ctaButtonGroup}>
              <Link to="/contact" className="btn btn-primary btn-lg">
                <span>Request Sandbox Credentials</span>
                <ArrowRight style={{ width: 16, height: 16 }} />
              </Link>
              <Link to="/products" className="btn btn-secondary btn-lg">
                <span>Explore Solutions Deck</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
