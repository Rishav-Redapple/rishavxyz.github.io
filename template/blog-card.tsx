export type BlogCardProps = {
  route: string
  slug?: string
  title?: string
  datetime?: string
  date?: string
  excerpt?: string
  category?: string | null
  ctaText?: string
  ctaClass?: string
}

export const BlogCard = ({
  route,
  slug,
  title,
  datetime,
  date,
  excerpt,
  category,
  ctaText = "Read",
  ctaClass = "",
}: BlogCardProps) => (
  <article>
    {title && (
      <h2>
        <a
          href={route}
          style={slug ? `view-transition-name: blog-title-${slug}` : undefined}
        >
          {title}
        </a>
      </h2>
    )}
    {date && (
      <p>
        <time
          datetime={datetime}
          style={slug ? `view-transition-name: blog-date-${slug}` : undefined}
        >
          {date}
        </time>
      </p>
    )}
    {excerpt && <p>{excerpt}</p>}
    <footer>
      {category && (
        <span
          data-cat
          style={slug ? `view-transition-name: blog-cat-${slug}` : undefined}
        >
          #{category}
        </span>
      )}
      <a href={route} role="button" class={ctaClass}>{ctaText}</a>
    </footer>
  </article>
)

export const BlogCardMini = ({
  route,
  slug,
  title,
  datetime,
  date,
  category,
}: Pick<BlogCardProps, 'route' | 'slug' | 'title' | 'datetime' | 'date' | 'category'>) => (
  <article data-theme="dark">
    <style>{`
      h3 { margin-top: 0; color: var(--pico-primary); }
      [data-cat] { color: var(--pico-code-color); }
    `}</style>

    <p>
      Latest blog
      {date && (
        <>
          {' | '}
          <time
            datetime={datetime}
            style={slug ? `view-transition-name: blog-date-${slug}` : undefined}
          >
            {date}
          </time>
        </>
      )}
    </p>
    {title && (
      <h3>
        <a
          href={route}
          style={slug ? `view-transition-name: blog-title-${slug}` : undefined}
        >
          {title}
        </a>
      </h3>
    )}
    <footer>
      {category && (
        <span
          data-cat
          style={slug ? `view-transition-name: blog-cat-${slug}` : undefined}
        >
          #{category}
        </span>
      )}
      <a href={route} role="button" class="contrast">
        Read this blog
      </a>
    </footer>
  </article>
)
