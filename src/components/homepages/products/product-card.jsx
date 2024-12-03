import React from "react";
import { Button } from "@/components/shadcn/ui/button";
import { Star } from "lucide-react";
import { currencyFormatToIDR } from "@/utils/tools/currency";

const ProductCard = ({
    image = null,
    name = null,
    price = null,
    oldPrice = null,
    rating = null,
    sold = null,
}) => {
    return (
        <div className="w-full border rounded-lg shadow-md p-4">
            <div className="w-full h-40 bg-gray-200 flex items-center justify-center rounded-md overflow-hidden">
                <img
                    src={image ? "https://via.placeholder.com/150" : ""}
                    alt={name}
                    className="object-contain w-full h-full"
                />
            </div>
            <div className="mt-4">
                <div className="flex items-center space-x-2">
                    <span className="text-xl font-bold text-gray-800">
                        {`${
                            price
                                ? `${currencyFormatToIDR({
                                      amount: Number(price),
                                  })}`
                                : ``
                        }`}
                    </span>
                    <span className="text-sm text-gray-500 line-through">
                        {`${
                            oldPrice
                                ? `${currencyFormatToIDR({
                                      amount: Number(oldPrice),
                                  })}`
                                : ``
                        }`}
                    </span>
                </div>

                <p className="text-gray-700 mt-2 text-sm">{name}</p>

                <div className="flex items-center mt-3 space-x-2">
                    {rating && (
                        <div className="flex items-center text-yellow-500 space-x-1">
                            <Star className="w-4 h-4" />
                            <span className="text-sm">{rating}</span>
                        </div>
                    )}
                    {sold && (
                        <span className="text-gray-500 text-sm">
                            Sold {sold}
                        </span>
                    )}
                </div>

                <Button variant="secondary" className="mt-2 w-full">
                    Add to Cart
                </Button>
            </div>
        </div>
    );
};

export default ProductCard;
