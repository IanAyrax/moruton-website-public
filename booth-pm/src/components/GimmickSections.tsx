'use client';

import React, { useEffect, useState } from 'react';
import styles from './AvatarGimmick.module.css';
import Link from 'next/link';
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

import BoothShowcase from './BoothShowcase';

const scrollMenu = (amount) => {
  const menu = document.getElementById("avatarGimmickImageList");
  menu.scrollBy({ left: amount, behavior: "smooth" });
};

const GimmickSections: React.FC = () => {
  //const [currentIndex, setCurrentIndex] = useState(0);
  const [avatarGimmickDatas, setAvatarGimmickDatas] = useState<any[]>([]);
  const [worldGimmickDatas, setWorldGimmickDatas] = useState<any[]>([]);
  const [otherGimmickDatas, setOtherGimmickDatas] = useState<any[]>([]);
  
  useEffect(() => {
      async function fetchProducts() {
        const res = await fetch('/api/booth/items');
        const data = await res.json();
        const items = data.items;

        const avatarGimmick = items.filter((item: any) => item.productBrand == 'moruton');
        setAvatarGimmickDatas(avatarGimmick);

        const worldGimmick = items.filter((item: any) => item.productBrand?.includes('moruton-world'));
        setWorldGimmickDatas(worldGimmick);

        const others = items.filter(
            (item: any) =>
            !item.productBrand?.includes('moruton') && !item.productBrand?.includes('moruton-world')
        );
        setOtherGimmickDatas(others);
        // //商品の表示件数
        // const limitedData = data.items.slice(0, 15);
        // setDatas(limitedData);

        // console.log(avatarGimmick);
        // console.log(worldGimmick);
      }
      fetchProducts();
  }, []);

  return (
    <div>
        <BoothShowcase 
            title = "もるらぼのアバターギミック" 
            link = "https://moruton.booth.pm/" 
            datas ={avatarGimmickDatas} 
            id = "avatarGimmickList"
        />
        <BoothShowcase 
            title = "もるらぼのワールドギミック" 
            link = "https://moruton-world.booth.pm/" 
            datas ={worldGimmickDatas} 
            id = "worldGimmickList"
        />
    </div>
  );
};

export default GimmickSections;
