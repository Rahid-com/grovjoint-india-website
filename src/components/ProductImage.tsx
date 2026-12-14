
'use client';

import { useState } from 'react';

type ProductImageProps = {
  model: string;
  name: string;
  minHeight?: number;
};

const pngProducts = [
  'GJET17S',
  'GJF14PN',
  'GJFA19A',
  'GJFA19P',
  'GJFL14A',
];

const jpegProducts = [
  'GJQRC19',
  'GJMT13U',
  'GJQFC29',
  'GJCP55T',
  
];

export default function ProductImage({
  model,
  name,
  minHeight = 230
}: ProductImageProps) {
  const [imageFailed, setImageFailed] = useState(false);

  const productModel = model.toUpperCase();

  const extension = jpegProducts.includes(productModel)
    ? 'jpeg'
    : pngProducts.includes(productModel)
    ? 'png'
    : 'jpg';

  return (
    <div
      className="product-visual"
      style={{
        width: '100%',
        height: `${minHeight}px`,
        minHeight: `${minHeight}px`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        padding: 7,
        background: '#f1eadf'
      }}
    >
      {!imageFailed ? (
        <img
          src={`/images/products/${model}.${extension}`}
          alt={`${name} - ${model}`}
          onError={() => setImageFailed(true)}
          style={{
            width: '150%',
            height: '150%',
            objectFit: 'contain',
            objectPosition: 'center',
            display: 'block',
            padding: 0
          }}
        />
      ) : (
        <span>Verified product image to be added</span>
      )}
    </div>
  );
}
