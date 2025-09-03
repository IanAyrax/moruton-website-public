import type { NextApiRequest, NextApiResponse } from 'next';

import { BoothSDK } from "@boothpm/src/lib/core/BoothPm";
import { NextRequest, NextResponse } from 'next/server';

// export async function getBoothItems(userId: string) {
//   const booth = new BoothPm({ lang: 'en' });

//   const listResult: BoothProductCollection = await booth.listProducts(0, {
//     sortBy: BoothPm.FILTERS.LOVES,
//     category: BoothPm.CATEGORIES.MODELS_3D,
//     onlyFreeProducts: true
//   });
  
//   const { productId }: BoothProductOverview = listResult.items[8];
//   const product = await booth.getProduct(productId);
//   await booth.save({ boothProduct: product, path: './downloads' });
// }

export async function GET(req: NextRequest) {
  const booth = new BoothSDK({ lang: 'en' });

  try {
    const products = await booth.find("もるラボ~Moruton Laboratory~", {
      sortBy: BoothSDK.FILTERS.NEW,
      // category: BoothPm.CATEGORIES.MODELS_3D,
      // onlyFreeProducts: true
    });
    return NextResponse.json(products);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}