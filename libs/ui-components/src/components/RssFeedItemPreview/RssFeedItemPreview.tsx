import React from 'react';

export interface RssFeedItemPreviewProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * The title of the RSS feed item
   */
  title?: string;
  /**
   * The image URL of the RSS feed item
   */
  image?: string;
  /**
   * The description/excerpt of the RSS feed item
   */
  description?: string;
  /**
   * Alt text for the image
   */
  imageAlt?: string;
  /**
   * Whether to show the image on top (true) or left (false)
   */
  imagePosition?: 'top' | 'left';
  /**
   * Click handler called when the component is clicked
   */
  onClick?: () => void;
  /**
   * Whether this feed item has been read
   */
  read?: boolean;
}

export const RssFeedItemPreview: React.FC<RssFeedItemPreviewProps> = ({
  title,
  image,
  description,
  imageAlt = 'Feed item image',
  imagePosition = 'left',
  className = '',
  onClick,
  read = false,
  ...props
}) => {
  const hasContent = title || image || description;

  if (!hasContent) {
    return null;
  }

  const renderImage = () => {
    if (!image) return null;

    return (
      <div
        className={`flex-shrink-0 overflow-hidden bg-gray-200 dark:bg-gray-700 ${
          imagePosition === 'top'
            ? 'w-full h-48 rounded-t-lg'
            : 'w-32 h-32 rounded-l-lg md:w-48 md:h-48'
        }`}
      >
        <img src={image} alt={imageAlt} className="w-full h-full object-cover" loading="lazy" />
      </div>
    );
  };

  const renderContent = () => (
    <div className="flex-1 p-4">
      {title && (
        <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100 line-clamp-2">
          {title}
        </h3>
      )}
      {description && (
        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3">{description}</p>
      )}
    </div>
  );

  return (
    <div
      className={`bg-white dark:bg-gray-900 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-700 overflow-hidden cursor-pointer ${
        imagePosition === 'top' ? 'flex flex-col' : 'flex flex-row'
      } ${read ? 'opacity-60' : ''} ${className}`}
      onClick={onClick}
      {...props}
    >
      {imagePosition === 'top' ? (
        <>
          {renderImage()}
          {renderContent()}
        </>
      ) : (
        <>
          {renderImage()}
          {renderContent()}
        </>
      )}
    </div>
  );
};
