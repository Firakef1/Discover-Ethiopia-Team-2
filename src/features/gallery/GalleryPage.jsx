import { photos } from './data/photos'

// Owner: Student 4 (Travel Tools, Gallery & Contact)
// TODO: category filter → responsive photo grid → click a photo to open the Lightbox.
export default function GalleryPage() {
  return (
    <section style={{ padding: '4rem 1rem' }}>
      <h1>Gallery</h1>
      <p>{photos.length} photo(s)</p>
    </section>
  )
}
