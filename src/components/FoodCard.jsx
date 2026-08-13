import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { Heart, ShoppingCart, Star, UtensilsCrossed, X } from 'lucide-react';
import { dishDetailsById } from '../data/dishDetails';
import { useCart } from './CartContext';
import { useFavourites } from './FavouritesContext';

const FALLBACK_IMAGE = '/food-fallback.svg';

const FoodCard = ({ item, onAddToCart }) => {
  const { name, price, rating, isVeg, isChefSpecial, description, image } = item;
  const [currentImage, setCurrentImage] = useState(image);
  const [isDishInfoOpen, setIsDishInfoOpen] = useState(false);
  const { addToCart } = useCart();
  const { isFavourited, toggleFavourite } = useFavourites();
  const isFavourite = isFavourited(item.id);
  const dishDetails = dishDetailsById[item.id] || {
    id: item.id,
    name,
    description,
    ingredients: [],
    preparationSteps: [],
    cookingStyle: 'Chef Prepared',
    preparationTime: 'Not specified',
    spiceLevel: 'Not specified',
    allergens: [],
    dietaryInfo: [],
    nutrition: { calories: 0, protein: 0, carbs: 0, fat: 0 },
    pairing: 'Ask your server for a matching beverage or dessert.',
    chefNote: 'Details will be added soon.',
  };

  useEffect(() => {
    setCurrentImage(image);
  }, [image]);

  useEffect(() => {
    if (!isDishInfoOpen) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsDishInfoOpen(false);
      }
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDishInfoOpen]);

  const modal = isDishInfoOpen
    ? createPortal(
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 px-3 py-3 backdrop-blur-[2px] sm:items-center sm:px-6 sm:py-6"
          onClick={() => setIsDishInfoOpen(false)}
          role="presentation"
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby={`dish-info-title-${item.id}`}
            className="max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-t-[2rem] rounded-b-[2rem] border border-burgundy/10 bg-[#FDF8F7] shadow-[0_30px_90px_rgba(62,19,17,0.28)] sm:rounded-[2rem]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-burgundy/10 px-5 py-4 sm:px-7 sm:py-5">
              <div>
                <p className="font-label-caps text-xs uppercase tracking-[0.28em] text-burgundy/70">
                  Know Your Dish
                </p>
                <h4 id={`dish-info-title-${item.id}`} className="mt-1 font-serif text-2xl font-bold text-burgundy sm:text-3xl">
                  {dishDetails.name}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setIsDishInfoOpen(false)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-burgundy shadow-sm transition hover:bg-burgundy hover:text-white"
                aria-label="Close dish details"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[calc(90vh-72px)] overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
              <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="space-y-6">
                  <section>
                    <h5 className="font-label-caps text-xs uppercase tracking-[0.26em] text-burgundy/70">Description</h5>
                    <p className="mt-3 text-sm leading-7 text-[#3F3335]/80">{dishDetails.description}</p>
                  </section>

                  <section>
                    <h5 className="font-label-caps text-xs uppercase tracking-[0.26em] text-burgundy/70">Ingredients</h5>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {dishDetails.ingredients.map((ingredient) => (
                        <span
                          key={ingredient}
                          className="rounded-full border border-burgundy/10 bg-white px-3 py-1 text-xs font-medium text-[#3F3335]/80 shadow-sm"
                        >
                          {ingredient}
                        </span>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h5 className="font-label-caps text-xs uppercase tracking-[0.26em] text-burgundy/70">Preparation Method</h5>
                    <ol className="mt-3 space-y-3">
                      {dishDetails.preparationSteps.map((step, index) => (
                        <li key={step} className="flex gap-3 text-sm leading-6 text-[#3F3335]/80">
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-burgundy text-[11px] font-semibold text-white">
                            {index + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </section>
                </div>

                <div className="space-y-5 rounded-[1.5rem] bg-white/80 p-5 shadow-inner shadow-burgundy/5 sm:p-6">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl bg-rose-light/20 p-4">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-burgundy/60">Cooking Style</p>
                      <p className="mt-1 font-medium text-[#3F3335]">{dishDetails.cookingStyle}</p>
                    </div>
                    <div className="rounded-2xl bg-rose-light/20 p-4">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-burgundy/60">Preparation Time</p>
                      <p className="mt-1 font-medium text-[#3F3335]">{dishDetails.preparationTime}</p>
                    </div>
                    <div className="rounded-2xl bg-rose-light/20 p-4">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-burgundy/60">Spice Level</p>
                      <p className="mt-1 font-medium text-[#3F3335]">{dishDetails.spiceLevel}</p>
                    </div>
                    <div className="rounded-2xl bg-rose-light/20 p-4">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-burgundy/60">Customer Rating</p>
                      <p className="mt-1 font-medium text-[#3F3335]">{rating.toFixed(1)} / 5.0</p>
                    </div>
                  </div>

                  <section>
                    <h5 className="font-label-caps text-xs uppercase tracking-[0.26em] text-burgundy/70">Allergens</h5>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {dishDetails.allergens.length > 0 ? dishDetails.allergens.map((allergen) => (
                        <span key={allergen} className="rounded-full bg-[#F4E7E3] px-3 py-1 text-xs font-medium text-burgundy">
                          {allergen}
                        </span>
                      )) : (
                        <span className="text-sm text-[#3F3335]/70">None highlighted.</span>
                      )}
                    </div>
                  </section>

                  <section>
                    <h5 className="font-label-caps text-xs uppercase tracking-[0.26em] text-burgundy/70">Dietary Information</h5>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {dishDetails.dietaryInfo.length > 0 ? dishDetails.dietaryInfo.map((label) => (
                        <span key={label} className="rounded-full border border-green-600/20 bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                          {label}
                        </span>
                      )) : (
                        <span className="text-sm text-[#3F3335]/70">Not specified.</span>
                      )}
                    </div>
                  </section>

                  <section>
                    <h5 className="font-label-caps text-xs uppercase tracking-[0.26em] text-burgundy/70">Nutrition Information</h5>
                    <div className="mt-3 grid grid-cols-2 gap-3">
                      <div className="rounded-2xl border border-burgundy/10 bg-white px-4 py-3 text-sm">
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-burgundy/55">Calories</span>
                        <span className="mt-1 block font-medium text-[#3F3335]">{dishDetails.nutrition.calories} kcal</span>
                      </div>
                      <div className="rounded-2xl border border-burgundy/10 bg-white px-4 py-3 text-sm">
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-burgundy/55">Protein</span>
                        <span className="mt-1 block font-medium text-[#3F3335]">{dishDetails.nutrition.protein} g</span>
                      </div>
                      <div className="rounded-2xl border border-burgundy/10 bg-white px-4 py-3 text-sm">
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-burgundy/55">Carbohydrates</span>
                        <span className="mt-1 block font-medium text-[#3F3335]">{dishDetails.nutrition.carbs} g</span>
                      </div>
                      <div className="rounded-2xl border border-burgundy/10 bg-white px-4 py-3 text-sm">
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-burgundy/55">Fat</span>
                        <span className="mt-1 block font-medium text-[#3F3335]">{dishDetails.nutrition.fat} g</span>
                      </div>
                    </div>
                  </section>

                  <section>
                    <h5 className="font-label-caps text-xs uppercase tracking-[0.26em] text-burgundy/70">Recommended Pairing</h5>
                    <p className="mt-3 text-sm leading-6 text-[#3F3335]/80">{dishDetails.pairing}</p>
                  </section>

                  <section>
                    <h5 className="font-label-caps text-xs uppercase tracking-[0.26em] text-burgundy/70">Chef's Note</h5>
                    <p className="mt-3 text-sm leading-6 text-[#3F3335]/80">{dishDetails.chefNote}</p>
                  </section>
                </div>
              </div>
            </div>
          </section>
        </div>,
        document.body
      )
    : null;

  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-burgundy/5 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col h-full">
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-rose-light/20">
        <Image
          src={currentImage}
          alt={name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          onError={() => setCurrentImage(FALLBACK_IMAGE)}
        />
        
        {/* Chef Special Badge */}
        {isChefSpecial && (
          <div className="absolute top-4 left-4 bg-burgundy/80 backdrop-blur-md text-[#FDF8F7] text-[10px] tracking-wider uppercase font-semibold px-3 py-1 rounded-full shadow-sm">
            Chef Special
          </div>
        )}
        
        {/* Rating Badge */}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-sm text-xs font-semibold text-[#3F3335]">
          <Star className="h-3.5 w-3.5 fill-amber-400 stroke-amber-400" />
          <span>{rating.toFixed(1)}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        {/* Title and Diet Indicator */}
        <div className="relative mb-2 flex items-start justify-between gap-3">
          <h3 className="font-serif text-lg font-bold text-burgundy group-hover:text-burgundy-dark transition-colors line-clamp-2">
            {name}
          </h3>

          <button
            type="button"
            onClick={() => setIsDishInfoOpen(true)}
            className="absolute right-7 top-0 flex h-6 w-6 items-center justify-center rounded-full border border-burgundy/15 bg-[#FDF8F7] text-burgundy shadow-sm transition hover:bg-burgundy hover:text-white"
            aria-label={`View preparation & ingredients: ${name}`}
            title="View preparation & ingredients"
          >
            <UtensilsCrossed className="h-3.5 w-3.5" />
          </button>
          
          {/* Veg/Non-Veg Dot Indicator */}
          <div 
            className={`border ${isVeg ? 'border-green-600' : 'border-red-600'} p-0.5 rounded-sm w-4 h-4 flex items-center justify-center flex-shrink-0 mt-1`}
            title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
          >
            <div className={`w-1.5 h-1.5 rounded-full ${isVeg ? 'bg-green-600' : 'bg-red-600'}`}></div>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-[#3F3335]/70 line-clamp-3 mb-6 flex-1 leading-relaxed">
          {description}
        </p>

        {/* Footer: Price & Add to Cart */}
        <div className="flex items-center justify-between mt-auto">
          <span className="font-serif text-xl font-bold text-[#3F3335]">
            ₹{price.toLocaleString('en-IN')}
          </span>
          <button
            onClick={() => (onAddToCart ? onAddToCart(item) : addToCart(item))}
            className="p-3 bg-burgundy text-[#FDF8F7] rounded-xl hover:bg-burgundy-dark active:scale-90 transition-all shadow-sm hover:shadow cursor-pointer"
            aria-label={`Add ${name} to cart`}
          >
            <ShoppingCart className="h-4 w-4" />
          </button>
        </div>

        {/* Favourites Row */}
        <div className="mt-3 pt-3 border-t border-burgundy/8 flex items-center justify-between">
          <button
            type="button"
            onClick={() => toggleFavourite(item)}
            className={`flex items-center gap-1.5 text-xs font-medium transition-all duration-200 ${
              isFavourite
                ? 'text-burgundy'
                : 'text-[#3F3335]/50 hover:text-burgundy'
            }`}
            aria-label={isFavourite ? `Remove ${name} from favourites` : `Add ${name} to favourites`}
          >
            <Heart
              className={`h-4 w-4 transition-all duration-200 ${
                isFavourite ? 'fill-burgundy stroke-burgundy' : 'stroke-current'
              }`}
            />
            <span>{isFavourite ? 'Saved to Favourites' : 'Add to Favourites'}</span>
          </button>
        </div>
      </div>
      {modal}
    </div>
  );
};

export default FoodCard;
