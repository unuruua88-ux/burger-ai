import React, { useState } from 'react';
import { Ingredient, Burger } from '../types';
import { Check, ShoppingCart } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { TextKey, useLang } from '../i18n';

// Үндсэн орцууд (Firebase дээр байгааг төсөөлж)
const defaultIngredients: (Ingredient & { name: TextKey })[] = [
  // Талх
  { id: '1', name: 'Классик талх', price: 500, category: 'bread' },
  { id: '2', name: 'Сезамтай талх', price: 700, category: 'bread' },
  { id: '3', name: 'Бүхэл үртэй талх', price: 800, category: 'bread' },
  
  // Мах
  { id: '4', name: 'Үхрийн мах', price: 2500, category: 'meat' },
  { id: '5', name: 'Тахианы мах', price: 2000, category: 'meat' },
  { id: '6', name: 'Ургамлын мах', price: 1800, category: 'meat' },
  
  // Бяслаг
  { id: '7', name: 'Чеддар бяслаг', price: 600, category: 'cheese' },
  { id: '8', name: 'Моззарелла', price: 700, category: 'cheese' },
  { id: '9', name: 'Швейцарь бяслаг', price: 800, category: 'cheese' },
  
  // Ногоо
  { id: '10', name: 'Салат навч', price: 200, category: 'vegetable' },
  { id: '11', name: 'Томоо', price: 300, category: 'vegetable' },
  { id: '12', name: 'Пияз', price: 150, category: 'vegetable' },
  { id: '13', name: 'Авокадо', price: 800, category: 'vegetable' },
  { id: '14', name: 'Өгөөс', price: 250, category: 'vegetable' },
  
  // Соус
  { id: '15', name: 'Кетчуп', price: 100, category: 'sauce' },
  { id: '16', name: 'Майонез', price: 100, category: 'sauce' },
  { id: '17', name: 'Барбекю соус', price: 150, category: 'sauce' },
  { id: '18', name: 'Халуун соус', price: 150, category: 'sauce' },
];

const BurgerBuilder: React.FC = () => {
  const { t, money } = useLang();
  const [ingredients] = useState(defaultIngredients);
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [burgerName, setBurgerName] = useState('');
  const { addToCart } = useCart();

  const getCategoryName = (category: string) => {
    switch (category) {
      case 'bread': return t('Талх');
      case 'meat': return t('Мах');
      case 'cheese': return t('Бяслаг');
      case 'vegetable': return t('Ногоо');
      case 'sauce': return t('Соус');
      default: return category;
    }
  };

  const getCategoryEmoji = (category: string) => {
    switch (category) {
      case 'bread': return '🍞';
      case 'meat': return '🥩';
      case 'cheese': return '🧀';
      case 'vegetable': return '🥬';
      case 'sauce': return '🥫';
      default: return '🍽️';
    }
  };

  const toggleIngredient = (ingredientId: string) => {
    setSelectedIngredients(prev =>
      prev.includes(ingredientId)
        ? prev.filter(id => id !== ingredientId)
        : [...prev, ingredientId]
    );
  };

  const getTotalPrice = () => {
    return selectedIngredients.reduce((total, id) => {
      const ingredient = ingredients.find(ing => ing.id === id);
      return total + (ingredient?.price || 0);
    }, 0);
  };

  const getSelectedIngredientNames = () => {
    return selectedIngredients
      .map(id => ingredients.find(ing => ing.id === id)?.name)
      .filter(Boolean);
  };

  const handleAddToCart = () => {
    if (selectedIngredients.length === 0) {
      alert(t('Орц сонгоно уу!'));
      return;
    }

    const burger: Burger = {
      id: Date.now().toString(),
      name: burgerName.trim() || t('Миний бүргер'),
      ingredients: selectedIngredients,
      totalPrice: getTotalPrice(),
    };

    addToCart(burger);
    alert(t('Бүргер сагсанд нэмэгдлээ!'));
    
    // Reset
    setSelectedIngredients([]);
    setBurgerName('');
  };

  const groupedIngredients = ingredients.reduce((groups, ingredient) => {
    const category = ingredient.category;
    if (!groups[category]) {
      groups[category] = [];
    }
    groups[category].push(ingredient);
    return groups;
  }, {} as Record<string, typeof defaultIngredients>);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            {t('🍔 Өөрийн бүргерээ бүтээ')}
          </h1>
          <p className="text-gray-600 text-lg">
            {t('Дуртай орцуудаа сонгоод амттай бүргерээ бүтээгээрэй!')}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Орцуудын жагсаалт */}
          <div className="lg:col-span-2 space-y-6">
            {Object.entries(groupedIngredients).map(([category, categoryIngredients]) => (
              <div key={category} className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold mb-4 flex items-center">
                  <span className="text-2xl mr-2">{getCategoryEmoji(category)}</span>
                  {getCategoryName(category)}
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {categoryIngredients.map(ingredient => (
                    <button
                      type="button"
                      aria-pressed={selectedIngredients.includes(ingredient.id)}
                      key={ingredient.id}
                      className={`border text-left rounded-lg p-4 cursor-pointer transition-all ${
                        selectedIngredients.includes(ingredient.id)
                          ? 'border-red-500 bg-red-50'
                          : 'border-gray-200 hover:border-red-300'
                      }`}
                      onClick={() => toggleIngredient(ingredient.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">{t(ingredient.name)}</h4>
                          <p className="text-red-600 font-semibold">{money(ingredient.price)}</p>
                        </div>
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          selectedIngredients.includes(ingredient.id)
                            ? 'border-red-500 bg-red-500'
                            : 'border-gray-300'
                        }`}>
                          {selectedIngredients.includes(ingredient.id) && (
                            <Check size={14} className="text-white" />
                          )}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Бүргерийн тойм */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
              <h3 className="text-xl font-semibold mb-4">{t('Таны бүргер')}</h3>
              
              {/* Бүргерийн нэр */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('Бүргерийн нэр')}
                </label>
                <input
                  type="text"
                  value={burgerName}
                  onChange={(e) => setBurgerName(e.target.value)}
                  placeholder={t('Миний бүргер')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              {/* Сонгосон орцууд */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-700 mb-2">{t('Сонгосон орцууд:')}</h4>
                {selectedIngredients.length > 0 ? (
                  <ul className="space-y-1 text-sm">
                    {getSelectedIngredientNames().map((name, index) => (
                      <li key={index} className="text-gray-600">• {name && t(name)}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-gray-500 text-sm">{t('Орц сонгоогүй байна')}</p>
                )}
              </div>

              {/* Нийт үнэ */}
              <div className="border-t pt-4 mb-6">
                <div className="flex justify-between items-center text-lg font-semibold">
                  <span>{t('Нийт үнэ:')}</span>
                  <span className="text-red-600">{money(getTotalPrice())}</span>
                </div>
              </div>

              {/* Сагсанд нэмэх товч */}
              <button
                onClick={handleAddToCart}
                disabled={selectedIngredients.length === 0}
                className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                <ShoppingCart className="mr-2" size={20} />
                {t('Сагсанд нэмэх')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BurgerBuilder;
