import { raw } from './jsx-runtime'

export type EmptyCardProps = {
  title?: string
  description?: string
}

const styles = `
  div.empty-container {
    display: grid;
    place-items: center;
    min-height: 60vh;
  }
  article.empty-card {
    text-align: center;
    width: 32rem;
    @media (width < 768px) {
      width: 100%;
    }
  }
`

export const EmptyCard = ({ title, description }: EmptyCardProps) => (
  <>
    <style>{raw(styles)}</style>
    <div class="empty-container">
      <article class="empty-card">
        {title && <h2>{title}</h2>}
        {description && <p>{description}</p>}
        <footer class="grid">
          <a href="/" role="button" class="contrast outline">
            Find home
          </a>
          <a href="/blogs" role="button">
            Read blogs
          </a>
        </footer>
      </article>
    </div>
  </>
)
