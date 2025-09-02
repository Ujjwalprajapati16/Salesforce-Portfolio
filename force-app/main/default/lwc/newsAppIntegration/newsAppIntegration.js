import { LightningElement, track } from "lwc";
import retriveNews from "@salesforce/apex/NewsAppController.retriveNews";

export default class NewsAppIntegration extends LightningElement {
  @track result;

  connectedCallback() {
    this.fetchNews();
  }

  fetchNews() {
    retriveNews({ countryCode: "us", category: "business" })
      .then((response) => {
        console.log(response);
        this.formatNewsData(response.articles);
        console.log(this.result);
      })
      .catch((error) => {
        console.error("Error fetching news:", JSON.stringify(error));
      });
  }

  formatNewsData(res) {
    this.result = res.map((article, index) => ({
      id: `news-${index + 1}`,
      source: article.source.name,
      title: article.title,
      description: article.description,
      url: article.url,
      urlToImage: article.urlToImage,
      author: article.author,
      publishedAt: new Date(article.publishedAt).toLocaleString(),
      content: article.content
    }));
  }
}
