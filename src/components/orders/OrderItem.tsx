import { MenuTypes } from '../../App';
import OrderItemActions from './OrderItemActions';
import OrderItemInfo from './OrderItemInfo';

interface OrderItemProps extends MenuTypes {
    onDecrease: (id: string) => void;
    onIncrease: (id: string) => void;
}

function OrderItem({
    id,
    title,
    price,
    amount,
    onDecrease,
    onIncrease,
}: OrderItemProps) {
    return (
        <div className="flex items-center justify-between">
            <OrderItemInfo price={price} amount={amount || '1'} title={title} />

            <OrderItemActions
                onDecrease={() => onDecrease(id)}
                onIncrease={() => onIncrease(id)}
            />
        </div>
    );
}

export default OrderItem;
