interface OrderItemInfoProps {
    title: string;
    price: number;
    amount: string;
}

function OrderItemInfo({ title, price, amount }: OrderItemInfoProps) {
    return (
        <div className="flex flex-col border-b-[#6d6d6d] py-[24px]">
            <p className="text-lg font-semibold">{title}</p>

            <div className="flex flex-row mt-[12px] gap-[47px]">
                <p className="text-[#ad5502] text-xl font-bold">${price}</p>

                <div className="border border-[#6d6d6d] rounded-[6px] w-[46px] h-[36px] text-[16px] font-bold flex items-center justify-center">
                    {amount}x
                </div>
            </div>
        </div>
    );
}

export default OrderItemInfo;
