export const products = [
  {
    id: 1,
    title: "Strawberry",
    subtitle: "Crispy & Crunchy",
    weight: "400 g",
    image: "/assets/strawberry.png?v=2",
    color: {
      bg: "#D87A5E",
      text: "#D87A5E",
      accent: "#FFCDD2"
    },
    features: ["100% Natural", "Crispy Crunchy", "Strawberry Taste"],
    floating: {
      items: ["/assets/strawberry.png?v=2", "/assets/strawberry.png?v=2"], // In a real app we'd have slice assets, using main for now with css scale
    }
  },
  {
    id: 2,
    title: "Banana",
    subtitle: "Crispy & Crunchy",
    weight: "400 g",
    image: "/assets/banana.png?v=2",
    color: {
      bg: "#9C92CE",
      text: "#8679C6",
      accent: "#D1C4E9"
    },
    features: ["100% Natural", "Crispy Crunchy", "Banana Sweetness"],
    floating: {
      items: ["/assets/banana-removebg-preview.png", "/assets/banana-removebg-preview.png"],
    }
  },
  {
    id: 3,
    title: "Mango",
    subtitle: "Crispy & Crunchy",
    weight: "400 g",
    image: "/assets/mango.png?v=2",
    color: {
      bg: "#EABC4B",
      text: "#D4A017",
      accent: "#FFF9C4"
    },
    features: ["100% Natural", "Crispy Crunchy", "Tropical Mango"],
    floating: {
      items: ["/assets/mango.png?v=2", "/assets/mango.png?v=2"],
    }
  },
  {
    id: 4,
    title: "Kiwi",
    subtitle: "Crispy & Crunchy",
    weight: "400 g",
    image: "/assets/kiwi.png?v=2",
    color: {
      bg: "#7CB342",
      text: "#689F38",
      accent: "#DCEDC8"
    },
    features: ["100% Natural", "Crispy Crunchy", "Tangy Kiwi"],
    floating: {
      items: ["/assets/kiwi.png?v=2", "/assets/kiwi.png?v=2"],
    }
  }
];
