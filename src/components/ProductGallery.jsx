import { useState } from 'react';
import './ProductGallery.css';

export function ProductGallery({ product }) {
  const { images, thumbnail, title } = product;
  const photos = images?.length ? images : [thumbnail].filter(Boolean);
  const [selected, setSelected] = useState(0);

  return (
    <div className="product-gallery">
      <div className="gallery-preview">
        {photos.length ? (
          <img src={photos[selected]} alt={`${title}, view ${selected + 1}`} />
        ) : (
          <p>Image unavailable</p>
        )}
      </div>
      {photos.length > 1 && (
        <div className="gallery-thumbnails" role="group" aria-label="Product images">
          {photos.map((photo, index) => (
            <button
              key={photo}
              type="button"
              aria-label={`Show image ${index + 1}`}
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
            >
              <img src={photo} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
