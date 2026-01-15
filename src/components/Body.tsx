import Meditation from "../images/meditation-space-glowing-heart-energy-cosmic-setting-person-meditates-light-emanating-their-set-against-vibrant-342768112.webp"
import Crown from "../images/sahasrara-chakra-seventh-crown-chakra-symbol-sahasrara-chakra-seventh-crown-chakra-symbol-isolated-vector-icon-116103755.webp"
import ThirdEye from "../images/360_F_251230077_h2itNudLWNrPsHcgDdQekQgJVzYHJ4cr.jpg"
import Throat from "../images/67691f03eb5bfa3289b3ea84_HD-wallpaper-throat-chakra-chakra-blue.jpg"
import Heart from "../images/heart-chakra-768x768.png"
import SolorPlexus from "../images/solarplexus-chakra-768x768.png"
import Sacral from "../images/sacral-chakra-symbol.jpg"
import Root from "../images/root-chakra-symbol.webp"

export default function Body() {
  return (
    
    <div className="chakra-container">
      <img className="meditation" src={Meditation} alt="meditation" />

      <div className="images-container">
        <div className="image-wrapper">
         <img className="crown-chakra" src={Crown} alt="crown-chakra" />
        </div>
        <div className="image-wrapper">
        <img className="third-eye" src={ThirdEye} alt="third-eye-chakra" />
        </div>
        <div className="image-wrapper">
        <img className="throat" src={Throat} alt="throat-chakra" />
        </div>
        <div className="image-wrapper">
        <img className="heart" src={Heart} alt="heart-chakra" />
        </div>
        <div className="image-wrapper">
        <img className="solar-plexus" src={SolorPlexus} alt="solor-plexus-chakra"/>
        </div>
        <div className="image-wrapper">
        <img className="sacral" src={Sacral} alt="sacral chakra" />
        </div>
        <div className="image-wrapper">
        <img className="root-chakra" src={Root} alt="root-chakra" />
        </div>
      </div>
      </div>
    
  )
}
