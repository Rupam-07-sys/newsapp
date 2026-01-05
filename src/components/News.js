import React, { Component } from 'react'
import NewsItem from './NewsItem'

export class News extends Component {
  constructor(){
    super();
    this.state= {
      articles : [],
      loading : true,
      page : 1
    }
    
  }

  async componentDidMount()
  {
    let url = "https://newsapi.org/v2/everything?q=apple&from=2025-12-26&to=2025-12-26&sortBy=popularity&apiKey=e69b0d14ed934374a902f551259ea0ea&page=1pageSize=20";
    let data = await fetch(url);
    let parsedData = await data.json();
    console.log(parsedData);
    this.setState({articles:parsedData.articles})
  }


  handlePrevClick = async()=>{
    
    console.log('Privious');
    let url = `https://newsapi.org/v2/everything?q=apple&from=2025-12-26&to=2025-12-26&sortBy=popularity&apiKey=e69b0d14ed934374a902f551259ea0ea&page=${this.state.page-1 }`;
    let data = await fetch(url);
    let parsedData = await data.json();
    console.log(parsedData);
    this.setState({
      page:this.state.page-1,
      articles:parsedData.articles
    })
    
  }

  handleNextClick = async ()=>{
     console.log('Next');
    let url = `https://newsapi.org/v2/everything?q=apple&from=2025-12-26&to=2025-12-26&sortBy=popularity&apiKey=e69b0d14ed934374a902f551259ea0ea&page=${this.state.page+1 }`;
    let data = await fetch(url);
    let parsedData = await data.json();
    console.log(parsedData);
    this.setState({
      page:this.state.page+1,
      articles:parsedData.articles
    })

  }



  render() {
    return (
      
        <div className="container my-3">
          <h2>News-Top Headlines</h2>
          
            <div className='row'>
            {this.state.articles.map((element)=>{
            return <div className='col-md-4' key={element.url}>
                <NewsItem title={element.title ?element.title.slice(0,45) : " "} description={element.description ?element.description.slice(0,88) : " "} imageUrl={element.urlToImage} newsUrl={element.url}/>
              </div>
            })}
              
            </div>
            <div className="d-flex justify-content-between">
              <button disabled={this.state.page<=1} type="button" className="btn btn-dark" 
              onClick={this.handlePrevClick}>&larr; Previous</button>
              <button type="button" className="btn btn-dark" onClick={this.handleNextClick}>Next &rarr;</button>
            </div>
            

        </div>

      
    )
  }
}

export default News