import Coin from '../Components/Coin';
import './HomeScreen.css';
import { useState, useEffect } from 'react';
import axios from 'axios';

const HomeScreen = () => {
    const [coins, setCoins] = useState([]);
    const [search, setSearch] = useState('');
    const [currency, setCurrency] = useState("usd");
    const [sorting, setSorting] = useState("market_cap");


    const availCurrencies = [
        { id: '1', name: "Indian Rupee", value: "inr", symbol: '₹' },
        { id: '2', name: "US Dollar", value: "usd", symbol: '$' },
        { id: '3', name: "Euro", value: "eur", symbol: '€' },
        { id: '4', name: "British Pound", value: "gbp", symbol: '£' },
        { id: '5', name: "Japanese Yen", value: "jpy", symbol: '¥' },
        { id: '6', name: "Australian Dollar", value: "aud", symbol: 'A$' },
        { id: '7', name: "Canadian Dollar", value: "cad", symbol: 'C$' },
        { id: '8', name: "Swiss Franc", value: "chf", symbol: 'Fr' },
        { id: '9', name: "Chinese Yuan", value: "cny", symbol: '¥' },
    ];

    const availableSorting = [
        {
            id: '1', name: "Name", value: "name"
        },
        {
            id: '2', name: "Price", value: "currrent_price"
        },
        {
            id: '3', name: "Volume", value: "total_volume"
        },
        {
            id: '4', name: "Market Cap", value: "market_cap"
        }

    ];
    useEffect(() => {

        axios.get(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency}&order=market_cap_desc&per_page=100&page=1&sparkline=false`)
        .then((res)=>{
            setCoins(res.data);
        })
        .catch((err)=>{
            console.log(err.message);
        })
         
    }, [currency]);

    const searchCoin = (e) => {
        setSearch(e.target.value);
    }
    const filterCoins = coins.filter((coin) => {
        return coin.name.toLowerCase().includes(search.toLowerCase());
    })

    const handleChange = (e) => {
        setCurrency(e.target.value);
    }

    const handleSortingChange = (e) => {
        setSorting(e.target.value);
    }

    switch (sorting) {
        case 'name':
            filterCoins.sort((a, b) => (a.name > b.name) ? 1 : -2);
            break;
        case 'current_price':
            filterCoins.sort((a, b) => (a.current_price > b.current_price) ? 1 : -2);
            break;
        case 'total_volume':
            filterCoins.sort((a, b) => (a.current_volume < b.current_volume) ? 1 : -2);
            break;
        case 'market_cap':
            filterCoins.sort((a, b) => (a.market_cap < b.market_cap) ? 1 : -2);
            break;
        default:
            break;

    }

    return (
        <div className="main-container">
            <div className='coin-search'>
                <h1 className='main-heading'>Cryptocurrency Tracking</h1>
                <form action="">
                    <input type="text"
                        placeholder='search'
                        className='coin-input'
                        value={search}
                        onChange={searchCoin}
                    />
                </form>
            </div>

            <div className="coin-options">
                <div className="coin-dropdown">
                    Select Currency
                    <select value={currency}
                        onChange={handleChange}
                        className='dropdown-menu'
                    >

                        {
                            availCurrencies.map((item) => (
                                <option value={item.value} key={item.id}>
                                    {item.name}
                                </option>
                            ))
                        }
                    </select>
                </div>

                <div className="coin-dropdown">
                    Sort By
                    <select value={sorting}
                        onChange={handleSortingChange}
                        className='dropdown-menu'
                    >

                        {
                            availableSorting.map((item) => (
                                <option value={item.value} key={item.id}>
                                    {item.name}
                                </option>
                            ))
                        }
                    </select>
                </div>

            </div>

            <div className="coins-container">
                {
                    filterCoins.map((coin) => {
                        return (
                            <Coin
                                id={coin.id}
                                image={coin.image}
                                name={coin.name}
                                symbol={coin.symbol}
                                price={coin.current_price}
                                volume={coin.total_volume}
                                priceChange={coin.price_change_percentage_24h}
                                marketCap={coin.market_cap}
                                currencySymbol={availCurrencies.find((item) => item.value === currency).symbol}
                            />
                        )
                    })
                }
            </div>




        </div>
    )
}

export default HomeScreen