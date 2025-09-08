"use client";
import React, { useEffect, useState } from 'react';
import {useParams } from 'next/navigation';
import { apiCall } from '../../services/apiCall';
import Card from '../../components/Card/card';
import BackArrow from '@/app/components/BackArrow/BackArrow';

import "./category.css"; 

const CategoryPage = () => {
  const [foodData, setFoodData] = useState([]);

  const params = useParams();
  const categoryName = params?.name?.toString() || "";

  useEffect(() => {
    const fetchData = async () => {
      const data = await apiCall();
      setFoodData(data);
    };
    fetchData();
  }, []);



  const filteredItems = foodData.filter(
    (food: any) => food.category.toLowerCase() === categoryName.toLowerCase()
  );

  return (
    <div className='breakfastPage'>
      <div className="bfHeader">
        <BackArrow/>
        <h2 className='bfHeading'>{categoryName.charAt(0).toUpperCase() + categoryName.slice(1).toLowerCase()}
</h2>
      </div>

      <h2 className='bfSideHeading'>Menu</h2>

      <div className='breakfastItems'>
        {filteredItems.map((item: any) => (
          <Card key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default CategoryPage;
