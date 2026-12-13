import paintBrushLogo from '../../icons/paint-brush-logo.png'
import tailwindLogo from '../../icons/tailwind-css-logo-orange.svg'
import chakraUiLogo from '../../icons/chakra-ui-logo-orange.svg'

export default function Banner() {
  return (
    <header className="
    mx-auto
    max-w-[1360px]
    h-[40px]
    cursor-default
    flex flex-row
    items-center
    bg-amber-600
    border-x-0 border-b-2 border-amber-800
    lg:rounded-b-md
    ">

      <div className="
      relative
      flex flex-row
      w-full
      items-center
      justify-center
      ">

        <img src={paintBrushLogo} alt="Brush Logo" className="
        absolute
        w-8 h-8
        left-1
        "/>

        <h1 className="
        font-banner
        text-gray-50
        ">
          Web App Theme Visualiser
        </h1>

        <div className="
        absolute
        flex flex-row
        align-items items-center
        justify-content justify-evenly
        right-1
        text-xs lg:text-sm
        font-semibold
        text-orange-300
        gap-1 lg:gap-2
        ">

          <p className="
          hidden md:block 
          ">
            <i>Tailwind CSS</i>
          </p>

          <a className="
          w-7 h-7
          bg-orange-300 rounded-[10%]
          cursor-pointer
          " 
          href="https://tailwindcss.com/"
          target="_blank"
          >
            <img src={tailwindLogo} alt="Tailwind Logo"/>        
          </a>

          <p className=" 
          hidden md:block
          ">
            <i>Chakra UI</i>
          </p>

          <a className="
          w-7 h-7
          bg-orange-300 rounded-[10%]
          cursor-pointer
          " 
          href="https://www.chakra-ui.com//"
          target="_blank"
          >
            <img src={chakraUiLogo} alt="Chakra UI Logo"/>        
          </a>          

        </div>

      </div>

    </header>
  )
}