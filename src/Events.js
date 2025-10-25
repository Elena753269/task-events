/*
   1. Создайте функцию createButton(). Необходимо, чтобы эта функция осуществила вставку в body тег button с текстом: "Удали меня".
      При клике по button удалить этот button.
*/
export function createButton() {
    const body = document.body;
    const button = document.createElement('button');
    button.textContent = 'Удали меня';
    body.append(button);

    button.addEventListener('click', (e) => {
        e.target.remove();
    });
}

/*
   2. Создайте функцию createArrList(arr), в которую передается 1 параметр: arr - массив строк.
      Функция выводит этот массив в виде маркированного списка внутри тега body.
      При наведении курсора мыши на элемент списка у этого элемента создается атрибут title, в котором записан его текст.
*/
export function createArrList(arr) {
    const ul = document.createElement('ul');
    document.body.append(ul);

    arr.forEach((str) => {
        const li = document.createElement('li');
        li.textContent = str;
        ul.append(li);

        li.addEventListener('mouseover', (e) => {
            e.target.setAttribute('title', str);
        });
    });
}

/*
   3. Создайте функцию createLink(), которая сгенерирует следующую разметку и вставит ее в body:

      <a href="https://tensor.ru/">tensor</a>

      При первом клике по ссылке в конец ее текста через пробел дописывается ее href.
      При следующем клике происходит действие по умолчанию (переход по ссылке в текущей вкладке).
*/
export function createLink() {
    const a = document.createElement('a');
    a.textContent = 'tensor';
    a.href = 'https://tensor.ru/';
    document.body.append(a);

    let firstClick = true;

    a.addEventListener('click', (e) => {
        if (firstClick) {
            e.preventDefault();
            e.target.textContent += ' ' + e.target.href;
            firstClick = false;
        }
    });
}

/*
   4. Создайте функцию createList(), которая сгенерирует следующую разметку и вставит ее в body:

      <ul>
         <li>Пункт</li>
      </ul>
      <button>Добавить пункт</button>

      При клике по элементу li ему в конец текста добавляется восклицательный знак.
      При клике по button в конец списка добавляется новый элемент li с текстом: "Пункт".
      Клик по новому li также добавляет восклицательный знак в конец текста.
*/
export function createList() {
    const ul = document.createElement('ul');
    const li = document.createElement('li');
    const button = document.createElement('button');

    li.textContent = 'Пункт';
    button.textContent = 'Добавить пункт';

    ul.append(li);
    document.body.append(ul, button);

    ul.addEventListener('click', (e) => {
        if (e.target && e.target.nodeName === 'LI') {
            e.target.textContent += '!';
        }
    });

    button.addEventListener('click', () => {
        const listItem = document.createElement('li');
        listItem.textContent = 'Пункт';
        ul.append(listItem);
    });
}
