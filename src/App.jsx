import CircularText from "./components/CircularText";
import CountUp from "./components/CountUp";
import Hello from "./components/SplitText";
import TextType from "./components/TextType";
import TrueFocus from "./components/TrueFocus";


const App = () => {

  const handleAnimationComplete = () => {
    console.log('All letters have animated!');
  };

  return (
    <div>
      <Hello
        text="Hello, GSAP!"
        className="text-2xl font-semibold text-center"
        delay={100}
        duration={0.6}
        ease="power3.out"
        splitType="chars"
        from={{ opacity: 0, y: 40 }}
        to={{ opacity: 1, y: 0 }}
        threshold={0.1}
        rootMargin="-100px"
        textAlign="center"
        onLetterAnimationComplete={handleAnimationComplete}
      />
  
      <CircularText
        text="REACT*BITS*COMPONENTS*"
        onHover="speedUp"
        spinDuration={20}
        className="custom-class"
      />

      <TextType 
        text={["Text typing effect", "for your websites", "Happy coding!"]}
        typingSpeed={75}
        pauseDuration={1500}
        showCursor={true}
        cursorCharacter="|"
      />

      <TrueFocus 
        sentence="Aftab Ahmed "
        manualMode={false}
        blurAmount={5}
        borderColor="red"
        animationDuration={2}
        pauseBetweenAnimations={1}
        />

        <CountUp
          from={0}
          to={100}
          separator=","
          direction="up"
          duration={1}
          className="count-up-text"
        />
    </div>
  )
}

export default App
