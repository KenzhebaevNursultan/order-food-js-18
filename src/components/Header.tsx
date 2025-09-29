import { MenuTypes } from '../App';
import Basket from './Basket';
interface HeaderProps {
    countOfFood: MenuTypes[];
    showOrder: () => void;
}
function Header(props: HeaderProps) {
    const { countOfFood, showOrder } = props;

    const getBasketFoodCount = () => {
        const result = countOfFood.reduce((acc, item) => {
            return acc + +item.amount!;
        }, 0);
        return result;
    };
    return (
        <div className="w-full bg-[#8a2b06] fixed z-10">
            <header className="py-[21px]  text-white flex items-center justify-between w-[1000px] m-auto ">
                <h2 className="text-3xl weight-bold">ReactMeals</h2>

                <Basket
                    countOfFood={getBasketFoodCount()}
                    showOrder={showOrder}
                />
            </header>
        </div>
    );
}

export default Header;
