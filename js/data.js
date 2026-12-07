// Workshop data for Sweet Bakehouse.
// main.js reads this array and draws one card for each workshop.
// Required fields: id, title, category, description, image.
// Our own extra fields: alt (image description), price (per person, in CAD) and duration.

const workshops = [
  {
    id: 1,
    title: "Basque Cheesecake Workshop",
    category: "Cakes",
    description: "A rich cheesecake made with cream cheese, eggs and fresh cream, baked hot until the top turns dark and caramelized.",
    image: "images/cheesecake.jpg",
    alt: "Basque cheesecake with a dark caramelized top and savoury toppings",
    duration: "2 hrs",
    price: 85
  },
  {
    id: 2,
    title: "Cream Swiss Roll Workshop",
    category: "Cakes",
    description: "A light vanilla sponge rolled around strawberry jam and homemade whipped cream, then topped with fresh strawberries.",
    image: "images/swiss-roll.jpg",
    alt: "Vanilla Swiss roll filled with strawberry jam and topped with cream and strawberries",
    duration: "3 hrs",
    price: 110
  },
  {
    id: 3,
    title: "Vanilla Cupcake Workshop",
    category: "Cakes",
    description: "A soft vanilla cupcake topped with a swirl of whipped buttercream and crunchy red sprinkles.",
    image: "images/cupcake.jpg",
    alt: "Vanilla cupcake topped with buttercream and red sprinkles",
    duration: "2.5 hrs",
    price: 95
  },
  {
    id: 4,
    title: "Homemade Bagel Workshop",
    category: "Bread",
    description: "A chewy bagel boiled and baked, sprinkled with black sesame and filled with cream cheese and crispy bacon.",
    image: "images/bagel.jpg",
    alt: "Black sesame bagel filled with cream cheese and bacon",
    duration: "3.5 hrs",
    price: 100
  },
  {
    id: 5,
    title: "Afternoon Tea Scone Workshop",
    category: "Bread",
    description: "Buttery scones made with cold butter and cream, baked in plain, matcha and chocolate chip flavours.",
    image: "images/scones.jpg",
    alt: "Basket of plain, matcha and chocolate chip scones",
    duration: "2 hrs",
    price: 80
  },
  {
    id: 6,
    title: "Chocolate Chip Cookie Workshop",
    category: "Treats",
    description: "A rich cocoa dough packed with chocolate chips and finished with a pinch of sea salt.",
    image: "images/cookies.jpg",
    alt: "Double chocolate chip cookies sprinkled with sea salt",
    duration: "1.5 hrs",
    price: 80
  },
  {
    id: 7,
    title: "Chocolate Brownie Workshop",
    category: "Treats",
    description: "A fudgy brownie made with dark chocolate and butter, served with fresh raspberries.",
    image: "images/brownie.jpg",
    alt: "Two stacked chocolate brownies with raspberries and mint",
    duration: "2 hrs",
    price: 85
  },
  {
    id: 8,
    title: "Baked Rice Cake Workshop",
    category: "Treats",
    description: "Glutinous rice cakes baked until puffy, dusted with roasted soybean powder and drizzled with brown sugar syrup.",
    image: "images/rice-cake.jpg",
    alt: "Baked rice cakes dusted with soybean powder and brown sugar syrup",
    duration: "1.5 hrs",
    price: 90
  }
];
