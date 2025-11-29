// src/MenuPage.jsx
import React from 'react';
import { useCart } from './CartContext';
import './App.css';

const menuItems = [
  // 🍗 Biryani Items
  {
    id: 'biri1',
    name: 'Chicken Biryani',
    price: 250,
    image: 'https://www.shutterstock.com/image-photo/traditional-chicken-biryani-served-brass-600nw-2622739739.jpg',
    tag: 'Spicy & flavourful biryani'
  },
  {
    id: 'mutton01',
    name: 'Mutton Biryani',
    price: 320,
    image: 'https://media.istockphoto.com/id/469866881/photo/mutton-gosht-biryani.jpg?s=612x612&w=0&k=20&c=FH6dExVNp_hb9JtJCyGrmKAhPJwQo3UdlMC6gHCbVLg=',

    tag: 'Premium tender mutton'
  },
  {
    id: 'egg01',
    name: 'Egg Biryani',
    price: 180,
    image: 'https://palatesdesire.com/wp-content/uploads/2022/05/Egg-biryani-recipe@palates-desire.jpg',
    tag: 'Budget-friendly & tasty'
  },
  {
    id: 'veg01',
    name: 'Veg Biryani',
    price: 160,
    image: 'https://i.ytimg.com/vi/VXUmDzRLNH0/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDusNGxmHWVwX3sEfcqADhz7tQ7VQ',
    tag: 'Healthy & aromatic'
  },

  // 🍕 Pizza & Burgers
  {
    id: 'pzza01',
    name: 'Veg Cheese Pizza',
    price: 199,
    image: 'https://t3.ftcdn.net/jpg/00/27/57/96/360_F_27579652_tM7V4fZBBw8RLmZo0Bi8WhtO2EosTRFD.jpg',
    tag: 'Cheesy and delicious'
  },
  {
    id: 'pzza02',
    name: 'Pepper Chicken Pizza',
    price: 299,
    image: 'https://smallbatch.co.in/cdn/shop/articles/Black_Pepper_Chicken_Pizza.png?v=1724223692',
    tag: 'Hot & spicy chicken'
  },
  {
    id: 'burg01',
    name: 'Chicken Burger',
    price: 180,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTC03rkUa2tSh2vKRzNqtAkGDwabn-IgVaLkQ&s',
    tag: 'Loaded with crispy patty'
  },
  {
    id: 'burg02',
    name: 'Veg Burger',
    price: 120,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqpCMCouPSDZqvpv2IMhuxCY8plDIEnexGtQ&s',
    tag: 'Soft bun, crunchy patty'
  },

  // 🍗 Starters
  {
    id: 'chkn65',
    name: 'Chicken 65',
    price: 200,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQ3eRLaCNAbPl2rvjolTh9JnAVhXi9qak_ew&s',
    tag: 'Spicy fried chicken'
  },
  {
    id: 'panneer01',
    name: 'Paneer Tikka',
    price: 190,
    image: 'https://lentillovingfamily.com/wp-content/uploads/2025/08/paneer-tikka-2.jpg',
    tag: 'Grilled cottage cheese'
  },

  // 🍟 Sides
  {
    id: 'fries01',
    name: 'French Fries',
    price: 90,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSo-yEQFkBTlySNv8Y-Vr-sdATg1tzy_kO2rg&s',
    tag: 'Crispy & fresh'
  },
  {
    id: 'roll01',
    name: 'Chicken Kathi Roll',
    price: 150,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGl27nHAzKEouLN4fGItpFX9NdK8FV-Byx1Q&s',
    tag: 'Street food favorite'
  },

  // 🍰 Desserts
  {
    id: 'des01',
    name: 'Chocolate Lava Cake',
    price: 140,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkD7OSbyvoEzYoqjoEAjzRxlV0QUXQ7E2M9g&s',
    tag: 'Hot & melting choco'
  },
  {
    id: 'ice01',
    name: 'Vanilla Ice Cream Cup',
    price: 60,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6yJ2XRFZDmagSZSzV1SRq3T9EZgxOEXTiHQ&s',
    tag: 'Cold & refreshing'
  },

  // 🥤 Drinks
  {
    id: 'coke3',
    name: 'Coke (750ml)',
    price: 50,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScBbN7uPbbhgrbPIZFJB0_5P3kY1cm23x4Cw&s',
    tag: 'Chilled soft drink'
  },
  {
    id: 'juice01',
    name: 'Fresh Orange Juice',
    price: 99,
    image: 'https://static.toiimg.com/thumb/msid-68562297,width-1280,height-720,resizemode-4/68562297.jpg',
    tag: 'Natural & energizing'
  }
];

const MenuPage = () => {
  const { addItem } = useCart();

  return (
    <div className="page-container">
      <header className="hero-section">
        <h1> <b>Serverless Eats</b></h1>
        <h3>Fresh food delivered with AWS-powered speed and reliability.</h3>
      </header>

      <h2 className="section-title">Today&apos;s Specials</h2>
      <div className="menu-grid">
        {menuItems.map((item) => (
          <div key={item.id} className="menu-card">
            <div className="menu-image-wrapper">
              <img src={item.image} alt={item.name} className="menu-image" />
            </div>
            <div className="menu-content">
              <h3>{item.name}</h3>
              <p className="tagline">{item.tag}</p>
              <div className="menu-footer">
                <span className="price">₹{item.price}</span>
                <button
                  className="primary-btn"
                  onClick={() => addItem(item)}
                >
                  Add to Cart +
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MenuPage;
