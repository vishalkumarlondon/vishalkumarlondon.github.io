# Making art with maths and code

It began with two circles and a triangle, and ended with a computer looking at nine thousand pictures of an art fair.

Data and art, 4 minute read, 28 December 2026

In March 2017 I started teaching myself design through mathematics, and I began about 2,300 years ago. The first proposition in Euclid's *Elements* shows how to draw a perfect equilateral triangle. You need two circles of the same size, each passing through the centre of the other. Join the centres to the point where the circles cross and you're done. No numbers and no calculator.

*Photo: Euclid's first proof: two circles, one triangle.*

From that one triangle you can draw a hexagon, a rectangle and a whole family of shapes. I found that beautiful, and useful too. If you understand how a shape is made, you can place it on a page or a screen with much more confidence.

Then it gets rougher and more interesting. Fractal geometry, from Benoit Mandelbrot, describes shapes that repeat at every scale, much as things grow in nature. One of my favourites is the Apollonian gasket: circles nested inside circles, for as long as you care to draw them. At The Bartlett, Michael Batty had shown that cities grow in much the same way.

*Photo: Madrid 🇪🇸 Captured with Caira by @camera_intelligence*

## Descartes, in code

Next came René Descartes. In *La Géométrie*, published in 1637, he gave points and lines letters, so that a length could be called y and a shape could be written as an equation. That is exactly what you need if you want a computer to draw it. I wrote a long essay about that for freeCodeCamp, with working code, and used the same ideas to make generative pieces of my own under the name vishualize.

One of his curves is called the folium. I wrote an algorithm for it in p5.js and kept the result as an artwork. The essay's other examples run from his own diagrams to Foster + Partners' design for an airport in Mexico City.

One of them was written in GLSL, a language for programming graphics, starting from a template by the artist Reza Ali. Languages like that are mostly used for serious things. Making art with them is much more fun.

*Photo: A sketch for Symmetry, placing modern artists on a triangle, a circle and a square.*

In July 2017 I held a dinner at the Chalton Gallery in London to launch a collaboration between a writer and a data artist. I was the data artist. Our first theme was symmetry.

## Reading a city through its pictures

By 2018 I had turned the same tools on London. I collected more than 30,000 social media posts about three events: 11,000 tweets about the Lumiere light festival, 11,000 about London Design Festival, and 5,600 Instagram posts and 3,200 tweets about Frieze. I read the words with natural language processing. Then I ran computer vision over about 9,000 images to find out which artworks at Frieze people photographed most.

The following January, Waltham Forest opened its year as the first London Borough of Culture with a three-day party. I couldn't go. So I collected 3,300 tweets about it and asked a model which words sat closest to the event. It gave me *fantastic*, *fun*, *enjoy*, *proud*, *children* and *families*. It looked like I'd missed a good one.

The numbers told the same story. There were 932 tweets on the opening Friday, and the busiest hour was eight in the evening. Two thirds were retweets. More than 700 tweets carried a picture. When I asked a second model to group the pictures by what was in them, two installations formed clear clusters of their own: Nest, by Marshmallow Laser Feast, and Into The Forest, by Greenaway & Greenaway. A year later I did the same for RISE, which opened Brent's year as borough of culture, with 3,000 tweets.

They didn't all work out so neatly. I built a map to see whether galleries, theatres and music venues push up the price of an Airbnb nearby. Some areas in the centre were certainly much dearer than the rest of their borough. Mayfair had 66 commercial galleries and an average of £366 a night, 80% above the rest of Westminster. Fitzrovia, with 28 galleries, was 38% above the rest of Camden. Deptford was 1% above Lewisham. Did the culture cause it? I wrote at the time that the question was still largely unanswered, and it was. I went back to it in January 2020 with three kinds of regression.

## How this led to a camera

In 2020 I tried to draw everything I did on one page. It came out as three areas: cultural data science, machine learning for creativity and design, and computational photography. I had been teaching computers to look at pictures. By then I was also helping to build something that takes them.

## Where this comes from

- [Using ancient mathematics to enrich my design skills, 2017](https://www.linkedin.com/pulse/using-ancient-mathematics-enrich-my-design-skills-vishal-kumar)
- [What René Descartes can teach you about design, 2018](https://www.linkedin.com/pulse/what-ren%C3%A9-descartes-can-teach-you-design-vishal-kumar)
- [Analysing culture in London, 2018](https://www.linkedin.com/pulse/analyzing-culture-london-using-social-media-data-part-vishal-kumar)
- [Welcome to the Forest, 2019](https://www.linkedin.com/pulse/welcome-forest-london-borough-culture-2019-twitter-analysis-kumar)
- [Cultural infrastructure and Airbnb, 2019](https://www.linkedin.com/pulse/does-cultural-infrastructure-affect-airbnb-prices-london-vishal-kumar)

[Read my research](https://vishalkumar.london/research/)

---
By Vishal Kumar. Web page: https://vishalkumar.london/blog/making-art-with-maths-and-code/
