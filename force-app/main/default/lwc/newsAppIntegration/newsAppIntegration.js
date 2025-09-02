import { LightningElement, track } from "lwc";
import retriveNews from "@salesforce/apex/NewsAppController.retriveNews";

export default class NewsAppIntegration extends LightningElement {
  @track result = [];
  @track selectedCountry = "us";
  @track selectedCategory = "business";

  @track isModalOpen = false;
  @track selectedArticle = {};

  // Dropdown Options
  countryOptions = [
    { label: "United States", value: "us" },
    { label: "India", value: "in" },
    { label: "United Kingdom", value: "gb" },
    { label: "Canada", value: "ca" }
  ];

  categoryOptions = [
    { label: "Business", value: "business" },
    { label: "Technology", value: "technology" },
    { label: "Health", value: "health" },
    { label: "Sports", value: "sports" },
    { label: "Entertainment", value: "entertainment" }
  ];

  connectedCallback() {
    this.fetchNews();
  }

  fetchNews() {
    retriveNews({
      countryCode: this.selectedCountry,
      category: this.selectedCategory
    })
      .then((response) => {
        // console.log("Raw API Response from Apex:", JSON.stringify(response));
        this.formatNewsData(response); // not response.articles
      })
      .catch((error) => {
        console.error("Error fetching news:", JSON.stringify(error));
      });
  }

  formatNewsData(res) {
    this.result = res.map((article, index) => {
      let imageUrl = article.urlToImage;
      if (imageUrl) {
        imageUrl =
          "https://images.weserv.nl/?url=" + encodeURIComponent(imageUrl);
      }

      return {
        id: `news-${index + 1}`,
        source: article.source?.name || "Unknown",
        title: article.title || "No Title",
        description: article.description || "",
        url: article.url,
        urlToImage: imageUrl,
        author: article.author || "N/A",
        publishedAt: article.publishedAt
          ? new Date(article.publishedAt).toLocaleString()
          : "",
        content: article.content || "No detailed content available."
      };
    });
  }

  // Dropdown Handlers
  handleCountryChange(event) {
    this.selectedCountry = event.detail.value;
    this.fetchNews();
  }

  handleCategoryChange(event) {
    this.selectedCategory = event.detail.value;
    this.fetchNews();
  }

  // Modal Handlers
  openModal(event) {
    const id = event.currentTarget.dataset.id;
    this.selectedArticle = this.result.find((art) => art.id === id);
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
  }

  stopPropagation(event) {
    event.stopPropagation();
  }
}
