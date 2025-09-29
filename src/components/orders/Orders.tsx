import { MenuTypes } from '../../App';
import OrderItem from './OrderItem';
import OrderTotal from './OrderTotal';

interface OrdersProps {
    onClose: () => void;
    orders: MenuTypes[];
    onDecrease: (id: string) => void;
    onIncrease: (id: string) => void;
}
function Orders({ onClose, orders, onIncrease, onDecrease }: OrdersProps) {
    const renderOrders = () => {
        return orders.map((item) => {
            return (
                <OrderItem
                    onIncrease={onIncrease}
                    onDecrease={onDecrease}
                    {...item}
                    key={item.id}
                />
            );
        });
    };

    const calcalateTotal = () => {
        return orders.reduce((acc, item) => {
            return acc + Number(item.price) * Number(item.amount);
        }, 0);
    };

    const isHasOreders = orders.length > 0;
    return (
        <div
            className="max-w-[671px] w-[600px] bg-white rounded-2xl p-[32px] overscroll-contain
"
        >
            {renderOrders()}
            <OrderTotal
                onClose={onClose}
                totalPrice={calcalateTotal()}
                isSholdShowButtons={isHasOreders}
            />
        </div>
    );
}

export default Orders;
