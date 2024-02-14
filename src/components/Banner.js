import { useState, useEffect, useCallback, useMemo } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { ArrowRightCircle } from 'react-bootstrap-icons';
import 'animate.css';
import TrackVisibility from 'react-on-screen';
import Lottie from 'lottie-react'; // Importa la biblioteca para renderizar Lottie
import lottie1 from '../assets/img/lottie1.json'; // Importa el archivo JSON de la animación Lottie

export const Banner = () => {
  const [loopNum, setLoopNum] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [text, setText] = useState('');
  const [delta, setDelta] = useState(150);
  const [setIndex] = useState(1);
  const period = 1500;

  const toRotate = useMemo(
    () => [
      'Web applications',
      'Mobile apps',
      'Software solutions',
      'Innovative products',
      'Cutting-edge technologies',
    ],
    []
  );

  const tick = useCallback(() => {
    let i = loopNum % toRotate.length;
    let fullText = toRotate[i];
    let updatedText = text;

    if (isDeleting) {
      updatedText = text.substring(0, text.length - 1);
    } else {
      if (text === fullText) {
        setIsDeleting(true);
        return;
      } else {
        updatedText = fullText.substring(0, text.length + 1);
      }
    }

    setText(updatedText);

    if (isDeleting && updatedText === '') {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
    }
  }, [isDeleting, loopNum, setText, toRotate, text]);

  useEffect(() => {
    let ticker = setInterval(() => {
      tick();
    }, delta);

    return () => {
      clearInterval(ticker);
    };
  }, [delta, tick]);

  useEffect(() => {
    let timer = setTimeout(() => {
      setIsDeleting(true);
    }, period / 2); // Comenzamos a borrar a la mitad del período total

    return () => {
      clearTimeout(timer);
    };
  }, [period]);

  return (
    <section className="banner" id="home">
      <Container>
        <Row className="aligh-items-center">
          <Col xs={12} md={6} xl={7}>
            <TrackVisibility>
              {({ isVisible }) => (
                <div
                  className={
                    isVisible ? 'animate__animated animate__fadeIn' : ''
                  }
                >
                  <span className="tagline">Welcome to Nerdlab!</span>
                  <h1 className="h1 medium fs-1">{`Turn Your Vision into`} </h1>
                  <h2>
                    <span
                      className="txt-rotate"
                      dataPeriod="2000"
                      data-rotate='[ "Web Developers", "Mobile Developers", "Problem Solvers"  ]'
                    >
                      <span className="wrap">{text}</span>
                    </span>
                  </h2>
                  <p>
                    At NerdLab, we craft custom cloud-powered software solutions
                    to drive innovation and growth. Our team creates
                    high-performance digital products tailored to your needs.
                    With a focus on quality and customer satisfaction, we
                    provide the tools for success in today's cloud-first world.
                    Discover how our solutions can achieve your business goals.
                  </p>
                  <button onClick={() => console.log('connect')}>
                    Let’s Connect <ArrowRightCircle size={25} />
                  </button>
                </div>
              )}
            </TrackVisibility>
          </Col>
          <Col xs={12} md={6} xl={5}>
            <TrackVisibility>
              {({ isVisible }) => (
                <div
                  className={
                    isVisible ? 'animate__animated animate__zoomIn' : ''
                  }
                >
                  <Lottie animationData={lottie1} />
                </div>
              )}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
    </section>
  );
};
