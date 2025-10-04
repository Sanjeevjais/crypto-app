
import './Coin.css'

import {useNavigate} from "react-router-dom";
const Coin = (props) => {
  let navigate=useNavigate();
  return (
    <div className="coin-container" onClick={()=>navigate(`/Coin/${props.id}`)}>
        <img src={props.image} alt={props.name} className='image'/>

        <h1 className='coin-name'>{props.name}</h1>
        <p className='coin-data'>{props.symbol}</p>

        <p className="coin-heading">Price</p>
        <p className="coin-data">{props.currencySymbol}{props.price}</p>

        <p className="coin-heading">Volume</p>
        <p className="coin-data">{props.currencySymbol}{props.volume?props.volume.toLocaleString():'N/A'}</p>

        <p className="coin-heading">Price Change</p>
        {props.priceChange < 0 ? (
            <p className="coin-data red">{props.priceChange?props.priceChange.toFixed(2):'N/A'}%</p>
        ) : (
            <p className="coin-data green">{props.priceChange?props.priceChange.toFixed(2):'N/A'}%</p>
        )}

        <p className="coin-heading">Market Cap</p>
        <p className="coin-data">{props.currencySymbol}{props.marketCap?props.marketCap.toLocaleString():'N/A'}</p>

    </div>
  )
}

export default Coin