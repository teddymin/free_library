import { pool } from './db';

const title = '서시';
const author = '윤동주';
const category = '근대문학, 시';
const description = '윤동주 시인의 대표작으로 꼽히는 작품 \n 시집 <하늘과 바람과 별과 시>의 서문격인 시였으므로 사람들이 서시라고 칭했는데 \n 그것이 오늘날에 이르러 제목으로 정착하였다';
const cover = '/covers/cover-01.jpg';
const content = ``;

async function main() {
  await pool.query(
    'insert into book(title, author, categories, description, cover,content ) values(?,?,?,?,?,?);    ',
    [title, author, category, description,cover, content]
  );
  console.log('저장 완료');
  await pool.end(); // 연결을 닫아야 실행이 끝납니다
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});