export const handleImageError = (
  e: React.SyntheticEvent<HTMLImageElement, Event>,
  fallbackUrl: string = '/images/pawpie-logo.png'
) => {
  const target = e.currentTarget;
  const currentSrc = target.src || '';

  const attemptCount = parseInt(target.dataset.attemptCount || '0', 10);
  target.dataset.attemptCount = (attemptCount + 1).toString();

  if (attemptCount === 0) {
    if (currentSrc.includes('pet-1')) {
      target.src = '/images/pets/mochi.jpg';
      return;
    }
    if (currentSrc.includes('pet-2')) {
      target.src = '/images/pets/momo.jpg';
      return;
    }
    if (currentSrc.includes('pet-3')) {
      target.src = '/images/pets/capi.jpg';
      return;
    }
    if (currentSrc.includes('mochi')) {
      target.src = '/images/pets/pet-1.jpg';
      return;
    }
    if (currentSrc.includes('momo')) {
      target.src = '/images/pets/pet-2.jpg';
      return;
    }
    if (currentSrc.includes('capi')) {
      target.src = '/images/pets/pet-3.jpg';
      return;
    }

    if (currentSrc.endsWith('.jpg')) {
      target.src = currentSrc.replace(/\.jpg$/, '.png');
      return;
    }
    if (currentSrc.endsWith('.png') && !currentSrc.includes('pawpie-logo')) {
      target.src = currentSrc.replace(/\.png$/, '.jpg');
      return;
    }
  }

  // Final fallback to default logo
  target.src = fallbackUrl;
};
