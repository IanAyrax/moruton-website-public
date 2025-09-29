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
  const [avatarGimmickShopName, setAvatarGimmickShopName] = useState<any>();
  const [avatarGimmickShopLink, setAvatarGimmickShopLink] = useState<any>();

  const [worldGimmickDatas, setWorldGimmickDatas] = useState<any[]>([]);
  const [worldGimmickShopName, setWorldGimmickShopName] = useState<any>();
  const [worldGimmickShopLink, setWorldGimmickShopLink] = useState<any>();

  const [otherGimmickDatas, setOtherGimmickDatas] = useState<any[]>([]);
  
  useEffect(() => {
      async function fetchProducts() {
        const res = await fetch('/api/booth/items');
        const data = await res.json();
        const items = data.items;

        const avatarGimmick = items.filter((item: any) => item.productBrand == 'moruton');
        setAvatarGimmickDatas(avatarGimmick);
        
        console.log(avatarGimmick.length)
        if(avatarGimmick.length > 0) {
          setAvatarGimmickShopName(avatarGimmick[0].shopName);
          setAvatarGimmickShopLink(avatarGimmick[0].shopURL);
        }

        const worldGimmick = items.filter((item: any) => item.productBrand?.includes('moruton-world'));
        setWorldGimmickDatas(worldGimmick);
        
         console.log(worldGimmick.length)
        if(worldGimmick.size > 0) {
          setWorldGimmickShopName(worldGimmick[0].shopName);
          setWorldGimmickShopLink(worldGimmick[0].shopURL);
        }

        const others = items.filter(
            (item: any) =>
            !item.productBrand?.includes('moruton') && !item.productBrand?.includes('moruton-world')
        );
        setOtherGimmickDatas(others);
        // //商品の表示件数
        // const limitedData = data.items.slice(0, 15);
        // setDatas(limitedData);

        //console.log(avatarGimmick);
        console.log(worldGimmick);
      }
      fetchProducts();
  }, []);

  return (
    <div>
        <BoothShowcase 
            title = "もるラボ~Moruton Laboratory~ アバターギミック"
            link = {avatarGimmickShopLink}
            datas ={avatarGimmickDatas} 
            id = "avatarGimmickList"
        />
        <BoothShowcase 
            title = "もるラボ~Moruton Laboratory~ ワールドギミック"
            link = {worldGimmickShopLink} 
            datas ={worldGimmickDatas} 
            id = "worldGimmickList"
        />
    </div>
  );
};

export default GimmickSections;
