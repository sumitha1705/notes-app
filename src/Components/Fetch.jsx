import React, { Component } from 'react';
import './Fetch.css'
class Appp extends Component {
  state = {
    articles: [],
    page: 0,
    searchTerm: '',
    isLoading: false,
  };

  componentDidMount() {
    this.fetchArticles();
  }

  fetchArticles = () => {
    const { page, searchTerm } = this.state;
    this.setState({ isLoading: true });

    fetch(`https://hn.algolia.com/api/v1/search?query=${searchTerm}&page=${page}`)
      .then(res => res.json())
      .then(data =>
        this.setState(prev => ({
          articles: [...prev.articles, ...data.hits],
          isLoading: false,
        }))
      )
      .catch(error => {
        console.error("Error fetching articles: ", error);
        this.setState({ isLoading: false });
      });
  };

  handleSearch = (e) => {
    this.setState(
      {
        searchTerm: e.target.value,
        articles: [],
        page: 0
      },
      this.fetchArticles
    );
  };

  loadMore = () => {
    this.setState(
      prev => ({ page: prev.page + 1 }),
      this.fetchArticles
    );
  };

  render() {
    const { articles, isLoading } = this.state;
    return (
      <div>
        <input
          type="text"
          onChange={this.handleSearch}
          placeholder="Search..."
        />
        {isLoading && <p>Loading...</p>}
        <ul>
          {articles.map(a => (
            <li key={a.objectID}>{a.title}</li>
          ))}
        </ul>
        <button onClick={this.loadMore} disabled={isLoading}>
          Load More
        </button>
      </div>
    );
  }
}

export default Appp;
