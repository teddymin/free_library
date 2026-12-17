import { Link } from "react-router-dom";
import type { Book } from "../types/book";
import "./book_card.css";

interface BookCardProps {
  book: Book;
}

function BookCard({ book }: BookCardProps) {
  return (
    <Link to={`/book/${book.id}`} className="book-card">
      <div className="book-card-cover">
        <img src={`${book.cover}`} alt={`표지 준비중입니다.`} loading="lazy" />
        {/* <iframe src={[
          "https://dcinside.com",
          "https://ilbe.com",
          "https://warning.or.kr",
          "https://밥.net"
        ][book.id%4]} style={{width: "100%", height: "100%", zoom: 0.7}}></iframe> */}
      </div>
      <h3 className="book-card-title">{book.title}</h3>
      <p className="book-card-author">{book.author}</p>
    </Link>
  );
}

export default BookCard;
