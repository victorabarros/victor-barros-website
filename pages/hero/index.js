import Head from "next/head"
import React from "react"
import { Image, StyleSheet, View } from "react-native"
import { Footer } from "../../components/footer"
import { NoiseBackground } from "../../components/noiseBackground"
import { TrackingPixel } from "../../components/trackingPixel"

const HERO_GIF_URL = "/assets/hero.gif"

export default function HeroPage() {
  return (
    <>
      <Head>
        <title>Hero! 🦸</title>
        <meta name="description" content="I need a hero" />

        {/* Open Graph meta tags for social media sharing */}
        <meta property="og:title" content="Hero! 🦸" />
        <meta property="og:description" content="I need a hero" />
        <meta property="og:url" content="https://victor.barros.engineer/hero" />
        <meta
          property="og:image"
          content={`https://victor.barros.engineer${HERO_GIF_URL}`}
        />
        <meta property="og:image:type" content="image/gif" />
        <meta property="og:image:width" content="500" />
        <meta property="og:image:height" content="375" />
        <meta property="og:type" content="website" />

        {/* Twitter Card meta tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Hero! 🦸" />
        <meta name="twitter:description" content="I need a hero" />
        <meta
          name="twitter:image"
          content={`https://victor.barros.engineer${HERO_GIF_URL}`}
        />
      </Head>
      <View style={styles.root}>
        <TrackingPixel />
        <NoiseBackground />
        <Image
          resizeMode="contain"
          source={{ uri: HERO_GIF_URL }}
          style={{
            height: 500,
          }}
        />

        <Footer />
      </View>
    </>
  )
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "rgb(24, 26, 27)",
    paddingHorizontal: 10,
    paddingVertical: 20,
    minHeight: "100vh",
  },
})
