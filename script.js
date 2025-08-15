const questions = [
    {
        code: "const numbers = [1, 2, 3];\nconst sum = numbers.____((a, b) => a + b);",
        answer: "reduce",
        language: "javascript",
        difficulty: "easy",
        hint: "Bu metot, bir dizinin her elemanı için bir reducer fonksiyonu çalıştırır ve tek bir çıktı değeri döndürür."
    },
    {
        code: "for i in ____:\n    print(i)",
        answer: "range(5)",
        language: "python",
        difficulty: "easy",
        hint: "Belirli bir sayı aralığında yineleme yapmak için kullanılır."
    },
    {
        code: "public class HelloWorld {\n    public static void main(String[] args) {\n        System.out.println(\"____\");\n    }\n}",
        answer: "Hello World",
        language: "java",
        difficulty: "easy",
        hint: "Klasik ilk program çıktısı."
    },
    {
        code: "let text = 'Hello World';\nconsole.log(text.____()); // 'hello world'",
        answer: "toLowerCase",
        language: "javascript",
        difficulty: "easy",
        hint: "Bir stringi küçük harflere dönüştüren metot."
    },
    {
        code: "numbers = [1, 2, 3]\nnumbers.append(____)",
        answer: "4",
        language: "python",
        difficulty: "easy",
        hint: "Bir listeye eleman eklemek için kullanılır."
    },
    {
        code: "const arr = [10, 20, 30];\nconsole.log(arr.includes(____));",
        answer: "20",
        language: "javascript",
        difficulty: "medium",
        hint: "Bir dizinin belirli bir değeri içerip içermediğini kontrol eder."
    },
    {
        code: "def greet(name):\n    return f\"Hello, {____}!\"",
        answer: "name",
        language: "python",
        difficulty: "easy",
        hint: "f-string içinde değişken kullanma."
    },
    {
        code: "if (____ > 18) {\n    console.log('Adult');\n}",
        answer: "age",
        language: "javascript",
        difficulty: "easy",
        hint: "Bir kişinin yaşını kontrol eden koşul."
    },
    {
        code: "String name = \"John\";\nSystem.out.println(name.length()____);",
        answer: ";",
        language: "java",
        difficulty: "easy",
        hint: "Java'da bir ifadeyi sonlandırmak için kullanılır."
    },
    {
        code: "print(len([1, 2, 3, ____]))",
        answer: "4",
        language: "python",
        difficulty: "easy",
        hint: "Bir listenin uzunluğunu hesaplamak için kullanılır."
    },
    {
        code: "import React from 'react';\nfunction MyComponent() {\n  return (\n    <div>\n      <h1>Hello, ____!</h1>\n    </div>\n  );\n}\nexport default MyComponent;",
        answer: "React",
        language: "javascript",
        difficulty: "medium",
        hint: "React bileşenlerinde kullanılan yaygın bir kütüphane."
    },
    {
        code: "class MyClass {\n  constructor(name) {\n    this.name = name;\n  }\n  sayHello() {\n    return `Hello, ${this.____}!`;\n  }\n}",
        answer: "name",
        language: "javascript",
        difficulty: "medium",
        hint: "Sınıf içinde bir özelliğe erişim."
    },
    {
        code: "SELECT ____ FROM Customers WHERE City = 'Berlin';",
        answer: "*",
        language: "sql",
        difficulty: "easy",
        hint: "Tüm sütunları seçmek için kullanılır."
    },
    {
        code: "public class Main {\n  public static void main(String[] args) {\n    int x = 10;\n    int y = 5;\n    System.out.println(x ____ y); // Çıktı: 50\n  }\n}",
        answer: "*",
        language: "java",
        difficulty: "easy",
        hint: "Çarpma işlemi operatörü."
    },
    {
        code: "const express = require('express');\nconst app = express();\napp.get('____', (req, res) => {\n  res.send('Hello World!');\n});",
        answer: "/",
        language: "javascript",
        difficulty: "hard",
        hint: "Ana dizin yolu."
    },
    {
        code: "const { useState } = require('react');\nfunction Counter() {\n  const [count, setCount] = useState(0);\n  return (\n    <button onClick={() => setCount(count + 1)}>Count: {____}</button>\n  );\n}",
        answer: "count",
        language: "javascript",
        difficulty: "medium",
        hint: "React'ta state değişkenine erişim."
    },
    {
        code: "<!DOCTYPE ____>",
        answer: "html",
        language: "html",
        difficulty: "easy",
        hint: "Bir HTML belgesinin türünü belirtir."
    },
    {
        code: "<a ____=\"https://www.google.com\">Google</a>",
        answer: "href",
        language: "html",
        difficulty: "easy",
        hint: "Bir bağlantının hedefini belirtir."
    },
    {
        code: "<img src=\"image.jpg\" ____=\"My Image\">",
        answer: "alt",
        language: "html",
        difficulty: "easy",
        hint: "Bir resim için alternatif metin belirtir."
    },
    {
        code: "body { ____: #f0f0f0; }",
        answer: "background-color",
        language: "css",
        difficulty: "easy",
        hint: "Bir elementin arka plan rengini ayarlar."
    },
    {
        code: "h1 { ____: 32px; }",
        answer: "font-size",
        language: "css",
        difficulty: "easy",
        hint: "Metnin boyutunu ayarlar."
    },
    {
        code: ".container { display: ____; }",
        answer: "flex",
        language: "css",
        difficulty: "medium",
        hint: "Esnek bir kutu düzeni oluşturur."
    },
    {
        code: "const promise = new Promise((____, reject) => {});",
        answer: "resolve",
        language: "javascript",
        difficulty: "medium",
        hint: "Bir sözün başarıyla tamamlandığını belirtir."
    },
    {
        code: "const json = '{\"name\": \"John\"}';\nconst user = JSON.____(json);",
        answer: "parse",
        language: "javascript",
        difficulty: "medium",
        hint: "Bir JSON dizesini bir nesneye dönüştürür."
    },
    {
        code: "async function fetchData() {\n  const response = await ____('https://api.example.com/data');\n}",
        answer: "fetch",
        language: "javascript",
        difficulty: "medium",
        hint: "Ağ istekleri yapmak için kullanılır."
    },
    {
        code: "import ____ as pd",
        answer: "pandas",
        language: "python",
        difficulty: "medium",
        hint: "Veri analizi için popüler bir Python kütüphanesi."
    },
    {
        code: "my_dict = {\"name\": \"John\", \"age\": 30};\nprint(my_dict.____())",
        answer: "keys",
        language: "python",
        difficulty: "medium",
        hint: "Bir sözlüğün anahtarlarını döndürür."
    },
    {
        code: "with open(\"file.txt\", \"____\") as f:\n    f.write(\"Hello\")",
        answer: "w",
        language: "python",
        difficulty: "medium",
        hint: "Bir dosyayı yazma modunda açar."
    },
    {
        code: "import java.util.____;",
        answer: "ArrayList",
        language: "java",
        difficulty: "medium",
        hint: "Dinamik bir dizi uygulaması."
    },
    {
        code: "try {\n  // code\n} ____ (Exception e) {\n  // handle error\n}",
        answer: "catch",
        language: "java",
        difficulty: "easy",
        hint: "Bir istisnayı yakalamak için kullanılır."
    },
    {
        code: "UPDATE Customers\nSET ContactName = 'Alfred'\nWHERE CustomerID = ____;",
        answer: "1",
        language: "sql",
        difficulty: "easy",
        hint: "Bir kaydı güncellemek için kullanılır."
    },
    {
        code: "const fruits = ['apple', 'banana']; console.log(fruits.____); // 2",
        answer: "length",
        language: "javascript",
        difficulty: "easy",
        hint: "Bir dizinin eleman sayısını döndürür."
    },
    {
        code: "console.log('hello'.____(0)); // 'h'",
        answer: "charAt",
        language: "javascript",
        difficulty: "easy",
        hint: "Belirtilen indeksteki karakteri döndürür."
    },
    {
        code: "const name = 'John'; const msg = `Hello, ${____}`",
        answer: "name",
        language: "javascript",
        difficulty: "easy",
        hint: "Template literal içinde değişken kullanma."
    },
    {
        code: "'  hello  '.____(); // 'hello'",
        answer: "trim",
        language: "javascript",
        difficulty: "easy",
        hint: "Bir stringin başındaki ve sonundaki boşlukları kaldırır."
    },
    {
        code: "Math.____(4.7); // 5",
        answer: "round",
        language: "javascript",
        difficulty: "easy",
        hint: "Bir sayıyı en yakın tam sayıya yuvarlar."
    },
    {
        code: "const d = new ____();",
        answer: "Date",
        language: "javascript",
        difficulty: "easy",
        hint: "Tarih ve saat nesnesi oluşturur."
    },
    {
        code: "'abc'.repeat(____); // 'abcabc'",
        answer: "2",
        language: "javascript",
        difficulty: "easy",
        hint: "Bir stringi belirtilen sayıda tekrarlar."
    },
    {
        code: "const arr = [1, 2, 3]; const newArr = arr.____(x => x * 2);",
        answer: "map",
        language: "javascript",
        difficulty: "medium",
        hint: "Bir dizinin her elemanı üzerinde bir fonksiyon çalıştırır ve yeni bir dizi döndürür."
    },
    {
        code: "const arr = [1, 2, 3, 4]; const evens = arr.____(x => x % 2 === 0);",
        answer: "filter",
        language: "javascript",
        difficulty: "medium",
        hint: "Belirtilen koşulu sağlayan elemanlardan yeni bir dizi oluşturur."
    },
    {
        code: "setTimeout(() => console.log('Hello'), ____); // 1 saniye bekler",
        answer: "1000",
        language: "javascript",
        difficulty: "medium",
        hint: "Belirtilen süre sonunda bir fonksiyon çalıştırır."
    },
    {
        code: "const { name, age } = { name: 'John', ____: 30 };",
        answer: "age",
        language: "javascript",
        difficulty: "medium",
        hint: "Nesne içinden 'age' özelliğini çıkaran yıkım (destructuring) ataması."
    },
    {
        code: "const arr1 = [1, 2]; const arr2 = [3, 4]; const combined = [...arr1, ...arr2];",
        answer: "...",
        language: "javascript",
        difficulty: "medium",
        hint: "Dizileri birleştirmek için yayma (spread) operatörü."
    },
    {
        code: "const obj = {a: 1, b: 2}; console.log(Object.____(obj)); // ['a', 'b']",
        answer: "keys",
        language: "javascript",
        difficulty: "medium",
        hint: "Bir nesnenin anahtarlarını içeren bir dizi döndürür."
    },
    {
        code: "JSON.____({ name: \"John\" }); // '{\"name\":\"John\"}'",
        answer: "stringify",
        language: "javascript",
        difficulty: "medium",
        hint: "Bir JavaScript nesnesini JSON dizesine dönüştürür."
    },
    {
        code: "const promise1 = Promise.resolve(3); const promise2 = 42; Promise.____([promise1, promise2]).then(values => console.log(values));",
        answer: "all",
        language: "javascript",
        difficulty: "hard",
        hint: "Tüm promise'lar tamamlandığında çalışan bir promise döndürür."
    },
    {
        code: "function* generator() { yield 1; yield 2; } const gen = ____();",
        answer: "generator",
        language: "javascript",
        difficulty: "hard",
        hint: "Bir üreteç (generator) fonksiyonundan bir üreteç nesnesi oluşturur."
    },
    {
        code: "const obj = {func: function() { return this; } }; obj.func() === ____;",
        answer: "obj",
        language: "javascript",
        difficulty: "hard",
        hint: "Bir nesne metodu içindeki 'this' anahtar kelimesinin neye işaret ettiğini belirtir."
    },
    {
        code: "const weakMap = new ____();",
        answer: "WeakMap",
        language: "javascript",
        difficulty: "hard",
        hint: "Anahtarların zayıf bir şekilde tutulduğu bir koleksiyon oluşturur."
    },
    {
        code: "const sym = ____('desc');",
        answer: "Symbol",
        language: "javascript",
        difficulty: "hard",
        hint: "Benzersiz bir sembol oluşturur."
    },
    {
        code: "'hello'.padStart(8, '____'); // '...hello'",
        answer: ".",
        language: "javascript",
        difficulty: "hard",
        hint: "Bir stringin başına belirtilen karakterle dolgu ekler."
    },
    {
        code: "class A {}; class B extends ____ {};",
        answer: "A",
        language: "javascript",
        difficulty: "hard",
        hint: "Bir sınıfın başka bir sınıftan kalıtım almasını sağlar."
    },
    {
        code: "'hello'.____() // 'HELLO'",
        answer: "upper",
        language: "python",
        difficulty: "easy",
        hint: "Bir stringi büyük harflere dönüştürür."
    },
    {
        code: "'world'.____('o') // 1",
        answer: "find",
        language: "python",
        difficulty: "easy",
        hint: "Bir alt stringin ilk bulunduğu indeksi döndürür."
    },
    {
        code: "abs(____) // 5",
        answer: "-5",
        language: "python",
        difficulty: "easy",
        hint: "Bir sayının mutlak değerini döndürür."
    },
    {
        code: "max(1, 2, ____) // 3",
        answer: "3",
        language: "python",
        difficulty: "easy",
        hint: "Verilen sayılar arasındaki en büyüğü döndürür."
    },
    {
        code: "'hello'.replace('l', '____') // 'hejjo'",
        answer: "j",
        language: "python",
        difficulty: "easy",
        hint: "Bir stringdeki bir alt stringi başka bir alt string ile değiştirir."
    },
    {
        code: "type(____) // <class 'int'>",
        answer: "1",
        language: "python",
        difficulty: "easy",
        hint: "Bir nesnenin türünü döndürür."
    },
    {
        code: "'1,2,3'.____(',') // ['1', '2', '3']",
        answer: "split",
        language: "python",
        difficulty: "easy",
        hint: "Bir stringi belirtilen ayırıcıya göre böler ve bir liste döndürür."
    },
    {
        code: "[x**2 for x in ____ if x % 2 == 0]",
        answer: "range(10)",
        language: "python",
        difficulty: "medium",
        hint: "Çift sayılar için liste üreteci (list comprehension)."
    },
    {
        code: "d = {'a': 1}; d.____('b', 2) // 2",
        answer: "get",
        language: "python",
        difficulty: "medium",
        hint: "Bir anahtarın değerini döndürür, anahtar yoksa varsayılan bir değer döndürür."
    },
    {
        code: "with open('f.txt', 'r') as f: f.____()",
        answer: "read",
        language: "python",
        difficulty: "medium",
        hint: "Bir dosyanın içeriğini okur."
    },
    {
        code: "import ____",
        answer: "random",
        language: "python",
        difficulty: "medium",
        hint: "Rastgele sayılar üretmek için kullanılan bir modül."
    },
    {
        code: "from datetime import ____",
        answer: "date",
        language: "python",
        difficulty: "medium",
        hint: "Tarih nesneleriyle çalışmak için kullanılır."
    },
    {
        code: "lambda x, y: x + ____",
        answer: "y",
        language: "python",
        difficulty: "medium",
        hint: "İki argümanı toplayan bir anonim fonksiyon."
    },
    {
        code: "s = {1, 2, 3}; s.____(4)",
        answer: "add",
        language: "python",
        difficulty: "medium",
        hint: "Bir kümeye eleman ekler."
    },
    {
        code: "def my_decorator(func):\n    def wrapper():\n        func()\n    return wrapper\n@____\ndef say_whee(): pass",
        answer: "my_decorator",
        language: "python",
        difficulty: "hard",
        hint: "Bir fonksiyona dekoratör uygulama."
    },
    {
        code: "import ____; re.search('a.c', 'abc')",
        answer: "re",
        language: "python",
        difficulty: "hard",
        hint: "Python'da düzenli ifadeler (regular expressions) için kullanılan modül."
    },
    {
        code: "from collections import ____",
        answer: "defaultdict",
        language: "python",
        difficulty: "hard",
        hint: "Eksik anahtarlar için varsayılan bir değer sağlayan bir sözlük alt sınıfı."
    },
    {
        code: "import itertools; list(itertools.____([1, 2], [3, 4]))",
        answer: "product",
        language: "python",
        difficulty: "hard",
        hint: "Girdilerin kartezyen çarpımını döndürür."
    },
    {
        code: "import asyncio; async def main(): await asyncio.____(1)",
        answer: "sleep",
        language: "python",
        difficulty: "hard",
        hint: "Asenkron bir görevde belirli bir süre bekler."
    },
    {
        code: "from functools import ____; reduce(lambda x, y: x+y, [1, 2, 3])",
        answer: "reduce",
        language: "python",
        difficulty: "hard",
        hint: "Bir diziye kümülatif olarak bir fonksiyon uygular."
    },
    {
        code: "a = [1, 2]; b = a; b.append(3); a == ____",
        answer: "[1, 2, 3]",
        language: "python",
        difficulty: "hard",
        hint: "Python'da listelerin referans tipli olduğunu gösterir."
    },
    {
        code: "\"hello\".____(1, 3) // \"el\"",
        answer: "substring",
        language: "java",
        difficulty: "easy",
        hint: "Bir stringin belirtilen aralıktaki bir alt dizesini döndürür."
    },
    {
        code: "\"a\".____(\"A\") // false",
        answer: "equals",
        language: "java",
        difficulty: "easy",
        hint: "İki stringin içeriğinin aynı olup olmadığını kontrol eder."
    },
    {
        code: "Math.____(2.1) // 2.0",
        answer: "floor",
        language: "java",
        difficulty: "easy",
        hint: "Verilen bir sayıdan küçük veya eşit en büyük tam sayıyı döndürür."
    },
    {
        code: "int[] arr = ____ int[5];",
        answer: "new",
        language: "java",
        difficulty: "easy",
        hint: "Java'da yeni bir dizi nesnesi oluşturur."
    },
    {
        code: "boolean b = ____;",
        answer: "true",
        language: "java",
        difficulty: "easy",
        hint: "Doğru veya yanlış değer alabilen bir veri türü."
    },
    {
        code: "char c = '____';",
        answer: "a",
        language: "java",
        difficulty: "easy",
        hint: "Tek bir karakteri temsil eden veri türü."
    },
    {
        code: "// This is a ____",
        answer: "comment",
        language: "java",
        difficulty: "easy",
        hint: "Kod içinde açıklama satırı."
    },
    {
        code: "ArrayList<String> list = new ____<>();",
        answer: "ArrayList",
        language: "java",
        difficulty: "medium",
        hint: "Dinamik boyutlu bir dizi uygulaması."
    },
    {
        code: "HashMap<String, Integer> map = new ____<>();",
        answer: "HashMap",
        language: "java",
        difficulty: "medium",
        hint: "Anahtar-değer çiftlerini depolayan bir veri yapısı."
    },
    {
        code: "for (int i = 0; i < 5; i____) {}",
        answer: "++",
        language: "java",
        difficulty: "medium",
        hint: "Bir döngüde sayacı bir artırmak için kullanılır."
    },
    {
        code: "class Car extends ____ {}",
        answer: "Vehicle",
        language: "java",
        difficulty: "medium",
        hint: "Bir sınıfın başka bir sınıftan kalıtım almasını sağlar."
    },
    {
        code: "public ____ void myMethod() {}",
        answer: "static",
        language: "java",
        difficulty: "medium",
        hint: "Bir metodun nesne oluşturulmadan çağrılabilmesini sağlar."
    },
    {
        code: "interface Animal { public void animalSound(); } class Pig ____ Animal {}",
        answer: "implements",
        language: "java",
        difficulty: "medium",
        hint: "Bir sınıfın bir arayüzü uygulamasını sağlar."
    },
    {
        code: "try { int x = 1/0; } catch (____ e) {}",
        answer: "Exception",
        language: "java",
        difficulty: "medium",
        hint: "Bir istisnayı yakalamak için kullanılır."
    },
    {
        code: "Stream.of(\"a\", \"b\").____(String::toUpperCase).collect(Collectors.toList());",
        answer: "map",
        language: "java",
        difficulty: "hard",
        hint: "Bir akıştaki her öğeye bir fonksiyon uygular."
    },
    {
        code: "Optional<String> opt = Optional.____(\"hello\");",
        answer: "of",
        language: "java",
        difficulty: "hard",
        hint: "Null olmayan bir değer için bir Optional nesnesi oluşturur."
    },
    {
        code: "Runnable r = () -> System.out.println(\"Hello\"); new ____(r).start();",
        answer: "Thread",
        language: "java",
        difficulty: "hard",
        hint: "Yeni bir iş parçacığı (thread) oluşturur ve başlatır."
    },
    {
        code: "java.lang.reflect.____",
        answer: "Method",
        language: "java",
        difficulty: "hard",
        hint: "Yansıma (reflection) API'sinde bir sınıf metodunu temsil eder."
    },
    {
        code: "@____(value=\"/users\")",
        answer: "RestController",
        language: "java",
        difficulty: "hard",
        hint: "Spring Framework'te bir RESTful denetleyiciyi işaretler."
    },
    {
        code: "javax.persistence.____",
        answer: "Entity",
        language: "java",
        difficulty: "hard",
        hint: "JPA'da bir sınıfın bir veritabanı tablosuna eşlendiğini belirtir."
    },
    {
        code: "java.util.concurrent.____",
        answer: "ExecutorService",
        language: "java",
        difficulty: "hard",
        hint: "Asenkron görevlerin yürütülmesini yöneten bir arayüz."
    },
    {
        code: "<h1>____</h1>",
        answer: "Heading",
        language: "html",
        difficulty: "easy",
        hint: "Birinci seviye başlık etiketi."
    },
    {
        code: "<p>This is a ____.</p>",
        answer: "paragraph",
        language: "html",
        difficulty: "easy",
        hint: "Bir metin paragrafını tanımlar."
    },
    {
        code: "<!-- ____ -->",
        answer: "comment",
        language: "html",
        difficulty: "easy",
        hint: "HTML koduna bir yorum ekler."
    },
    {
        code: "<br> is for a line ____.",
        answer: "break",
        language: "html",
        difficulty: "easy",
        hint: "Bir satır sonu ekler."
    },
    {
        code: "<strong>makes text ____</strong>",
        answer: "bold",
        language: "html",
        difficulty: "easy",
        hint: "Metni kalın yapar."
    },
    {
        code: "<em>makes text ____</em>",
        answer: "italic",
        language: "html",
        difficulty: "easy",
        hint: "Metni italik yapar."
    },
    {
        code: "<ul><li>____</li></ul>",
        answer: "item",
        language: "html",
        difficulty: "easy",
        hint: "Sırasız bir listede bir öğeyi temsil eder."
    },
    {
        code: "<form ____=\"/submit\">\n",
        answer: "action",
        language: "html",
        difficulty: "medium",
        hint: "Form verilerinin gönderileceği URL'yi belirtir."
    },
    {
        code: "<input type=\"____\">\n",
        answer: "text",
        language: "html",
        difficulty: "medium",
        hint: "Tek satırlık bir metin giriş alanı oluşturur."
    },
    {
        code: "<textarea ____=\"5\" cols=\"30\"></textarea>",
        answer: "rows",
        language: "html",
        difficulty: "medium",
        hint: "Çok satırlı bir metin giriş alanının görünür satır sayısını belirtir."
    },
    {
        code: "<button type=\"____\">Click</button>",
        answer: "button",
        language: "html",
        difficulty: "medium",
        hint: "Bir düğmenin türünü belirtir."
    },
    {
        code: "<table><tr><td>____</td></tr></table>",
        answer: "data",
        language: "html",
        difficulty: "medium",
        hint: "Bir tablodaki bir hücreyi temsil eder."
    },
    {
        code: "<header>This is a ____.</header>",
        answer: "header",
        language: "html",
        difficulty: "medium",
        hint: "Bir sayfanın veya bölümün başlığını temsil eder."
    },
    {
        code: "<footer>This is a ____.</footer>",
        answer: "footer",
        language: "html",
        difficulty: "medium",
        hint: "Bir sayfanın veya bölümün altbilgisini temsil eder."
    },
    {
        code: "<canvas id=\"myCanvas\" width=\"200\" ____=\"100\"></canvas>",
        answer: "height",
        language: "html",
        difficulty: "hard",
        hint: "Bir tuvalin yüksekliğini belirtir."
    },
    {
        code: "<video ____ src=\"movie.mp4\"></video>",
        answer: "controls",
        language: "html",
        difficulty: "hard",
        hint: "Video oynatıcı kontrollerini gösterir."
    },
    {
        code: "<audio controls src=\"audio.mp3\"></____>",
        answer: "audio",
        language: "html",
        difficulty: "hard",
        hint: "Ses içeriğini gömmek için kullanılır."
    },
    {
        code: "<iframe src=\"____.html\"></iframe>",
        answer: "demo",
        language: "html",
        difficulty: "hard",
        hint: "Başka bir HTML belgesini geçerli belgeye gömer."
    },
    {
        code: "<meta ____=\"UTF-8\">\n",
        answer: "charset",
        language: "html",
        difficulty: "hard",
        hint: "Belgenin karakter kodlamasını belirtir."
    },
    {
        code: "<link rel=\"stylesheet\" href=\"____.css\">\n",
        answer: "styles",
        language: "html",
        difficulty: "hard",
        hint: "Harici bir stil sayfası bağlar."
    },
    {
        code: "<script src=\"____.js\"></script>",
        answer: "script",
        language: "html",
        difficulty: "hard",
        hint: "Harici bir betik dosyası bağlar."
    },
    {
        code: "p { ____: red; }",
        answer: "color",
        language: "css",
        difficulty: "easy",
        hint: "Metin rengini ayarlar."
    },
    {
        code: "body { font-____: Arial; }",
        answer: "family",
        language: "css",
        difficulty: "easy",
        hint: "Yazı tipi ailesini belirtir."
    },
    {
        code: "h1 { text-____: center; }",
        answer: "align",
        language: "css",
        difficulty: "easy",
        hint: "Metni yatay olarak hizalar."
    },
    {
        code: "p { ____-decoration: none; }",
        answer: "text",
        language: "css",
        difficulty: "easy",
        hint: "Metin süslemesini kaldırır."
    },
    {
        code: "div { ____: 1px solid black; }",
        answer: "border",
        language: "css",
        difficulty: "easy",
        hint: "Bir elementin etrafına bir kenarlık ekler."
    },
    {
        code: "img { ____: 100px; }",
        answer: "width",
        language: "css",
        difficulty: "easy",
        hint: "Bir elementin genişliğini ayarlar."
    },
    {
        code: "a:____ { color: green; }",
        answer: "hover",
        language: "css",
        difficulty: "easy",
        hint: "Fare ile üzerine gelindiğinde bir bağlantının stilini değiştirir."
    },
    {
        code: "div { ____: 10px; }",
        answer: "padding",
        language: "css",
        difficulty: "medium",
        hint: "Bir elementin içeriği ile kenarlığı arasındaki boşluğu ayarlar."
    },
    {
        code: "div { ____: 20px; }",
        answer: "margin",
        language: "css",
        difficulty: "medium",
        hint: "Bir elementin kenarlığının dışındaki boşluğu ayarlar."
    },
    {
        code: ".box { box-____: 5px 10px; }",
        answer: "shadow",
        language: "css",
        difficulty: "medium",
        hint: "Bir elemente gölge efekti ekler."
    },
    {
        code: "p::____-letter { font-size: 200%; }",
        answer: "first",
        language: "css",
        difficulty: "medium",
        hint: "Bir elementin ilk harfini seçer."
    },
    {
        code: "div { ____: relative; }",
        answer: "position",
        language: "css",
        difficulty: "medium",
        hint: "Bir elementin konumlandırma türünü belirtir."
    },
    {
        code: "#main { ____: 2; }",
        answer: "grid-column",
        language: "css",
        difficulty: "medium",
        hint: "Bir grid öğesinin hangi sütunda başlayacağını belirtir."
    },
    {
        code: "@media (max-width: 600px) { body { ____: lightblue; } }",
        answer: "background-color",
        language: "css",
        difficulty: "medium",
        hint: "Duyarlı tasarım için medya sorgusu."
    },
    {
        code: "div { ____: rotate(7deg); }",
        answer: "transform",
        language: "css",
        difficulty: "hard",
        hint: "Bir elemente 2B veya 3B dönüşüm uygular."
    },
    {
        code: "div { ____: mymove 5s infinite; }",
        answer: "animation",
        language: "css",
        difficulty: "hard",
        hint: "Bir elemente animasyon uygular."
    },
    {
        code: "@____ mymove { from {top: 0px;} to {top: 200px;} }",
        answer: "keyframes",
        language: "css",
        difficulty: "hard",
        hint: "Bir animasyonun adımlarını tanımlar."
    },
    {
        code: ".container { display: grid; grid-template-____: 1fr 1fr; }",
        answer: "columns",
        language: "css",
        difficulty: "hard",
        hint: "Bir grid düzeninin sütunlarını tanımlar."
    },
    {
        code: "var(____-blue)",
        answer: "--",
        language: "css",
        difficulty: "hard",
        hint: "Özel bir CSS değişkenine erişir."
    },
    {
        code: "div > p { background-color: yellow; } /* selects ____ p */",
        answer: "direct child",
        language: "css",
        difficulty: "hard",
        hint: "Bir elementin doğrudan alt öğelerini seçer."
    },
    {
        code: "input[type=\"text\"] { ____: red; }",
        answer: "color",
        language: "css",
        difficulty: "hard",
        hint: "Belirli bir özniteliğe sahip elementleri seçer."
    },
    {
        code: "____ TABLE Customers;",
        answer: "DROP",
        language: "sql",
        difficulty: "easy",
        hint: "Mevcut bir tabloyu siler."
    },
    {
        code: "____ INTO Customers (Name) VALUES ('John');",
        answer: "INSERT",
        language: "sql",
        difficulty: "easy",
        hint: "Bir tabloya yeni bir kayıt ekler."
    },
    {
        code: "____ Customers SET Name = 'Alfred' WHERE ID = 1;",
        answer: "UPDATE",
        language: "sql",
        difficulty: "easy",
        hint: "Bir tablodaki mevcut bir kaydı günceller."
    },
    {
        code: "____ FROM Customers WHERE Name = 'John';",
        answer: "DELETE",
        language: "sql",
        difficulty: "easy",
        hint: "Bir tablodan bir kaydı siler."
    },
    {
        code: "SELECT ____(Price) FROM Products;",
        answer: "AVG",
        language: "sql",
        difficulty: "easy",
        hint: "Sayısal bir sütunun ortalama değerini döndürür."
    },
    {
        code: "SELECT ____(Price) FROM Products;",
        answer: "SUM",
        language: "sql",
        difficulty: "easy",
        hint: "Sayısal bir sütunun toplamını döndürür."
    },
    {
        code: "SELECT ____(*) FROM Products;",
        answer: "COUNT",
        language: "sql",
        difficulty: "easy",
        hint: "Bir tablodaki kayıt sayısını döndürür."
    },
    {
        code: "SELECT * FROM Orders ____ JOIN Customers ON Orders.CustomerID=Customers.CustomerID;",
        answer: "INNER",
        language: "sql",
        difficulty: "medium",
        hint: "İki tabloda da eşleşen değerlere sahip kayıtları döndürür."
    },
    {
        code: "SELECT * FROM Customers ____ JOIN Orders ON Customers.CustomerID=Orders.CustomerID;",
        answer: "LEFT",
        language: "sql",
        difficulty: "medium",
        hint: "Sol tablodaki tüm kayıtları ve sağ tablodaki eşleşen kayıtları döndürür."
    },
    {
        code: "SELECT * FROM Customers ORDER ____ Name;",
        answer: "BY",
        language: "sql",
        difficulty: "medium",
        hint: "Sonuç kümesini sıralamak için kullanılır."
    },
    {
        code: "SELECT * FROM Customers WHERE Name ____ 'a%';",
        answer: "LIKE",
        language: "sql",
        difficulty: "medium",
        hint: "Bir sütunda belirli bir deseni aramak için kullanılır."
    },
    {
        code: "SELECT * FROM Customers WHERE Country ____ ('Germany', 'France');",
        answer: "IN",
        language: "sql",
        difficulty: "medium",
        hint: "Bir sütundaki bir değer için birden çok olası değer belirtmeye izin verir."
    },
    {
        code: "SELECT * FROM Products WHERE Price ____ 10 AND Price <= 20;",
        answer: ">=",
        language: "sql",
        difficulty: "medium",
        hint: "Büyük veya eşit operatörü."
    },
    {
        code: "CREATE ____ my_view AS SELECT * FROM Customers;",
        answer: "VIEW",
        language: "sql",
        difficulty: "medium",
        hint: "Sanal bir tablo oluşturur."
    },
    {
        code: "SELECT COUNT(ID), Country FROM Customers GROUP BY Country ____ COUNT(ID) > 5;",
        answer: "HAVING",
        language: "sql",
        difficulty: "hard",
        hint: "GROUP BY ile kullanıldığında bir koşul belirtir."
    },
    {
        code: "SELECT * FROM Customers LIMIT 10 ____ 20;",
        answer: "OFFSET",
        language: "sql",
        difficulty: "hard",
        hint: "Sonuç kümesinde belirli bir sayıda kaydı atlar."
    },
    {
        code: "CREATE ____ Customers;",
        answer: "INDEX",
        language: "sql",
        difficulty: "hard",
        hint: "Veritabanından çok hızlı bir şekilde veri almak için kullanılır."
    },
    {
        code: "ALTER TABLE Customers ADD ____ VARCHAR(255);",
        answer: "Email",
        language: "sql",
        difficulty: "hard",
        hint: "Mevcut bir tabloya bir sütun ekler."
    },
    {
        code: "____ PROCEDURE SelectAllCustomers AS SELECT * FROM Customers GO;",
        answer: "CREATE",
        language: "sql",
        difficulty: "hard",
        hint: "Bir saklı yordam oluşturur."
    },
    {
        code: "SELECT Name FROM Customers ____ SELECT Name FROM Suppliers;",
        answer: "UNION",
        language: "sql",
        difficulty: "hard",
        hint: "İki veya daha fazla SELECT ifadesinin sonuç kümesini birleştirir."
    },
    {
        code: "CASE WHEN Price > 30 THEN 'Expensive' ____ 'Cheap' END",
        answer: "ELSE",
        language: "sql",
        difficulty: "hard",
        hint: "Koşullu ifadeler oluşturur."
    },
    {
        code: "const arr = [1, 2, 3]; arr.____(0); // [0, 1, 2, 3]",
        answer: "unshift",
        language: "javascript",
        difficulty: "easy",
        hint: "Dizinin başına bir veya daha fazla eleman ekler."
    },
    {
        code: "const arr = [1, 2, 3]; arr.____(); // [1, 2]",
        answer: "pop",
        language: "javascript",
        difficulty: "easy",
        hint: "Dizinin sonundaki elemanı kaldırır."
    },
    {
        code: "const arr = [1, 2, 3]; arr.____(); // [2, 3]",
        answer: "shift",
        language: "javascript",
        difficulty: "easy",
        hint: "Dizinin ilk elemanını kaldırır."
    },
    {
        code: "const str = 'hello'; str.____(1); // 'e'",
        answer: "charAt",
        language: "javascript",
        difficulty: "easy",
        hint: "Belirtilen index'teki karakteri döndürür."
    },
    {
        code: "const str = 'hello'; str.____('h'); // 0",
        answer: "indexOf",
        language: "javascript",
        difficulty: "easy",
        hint: "Belirtilen bir değerin ilk bulunduğu dizini döndürür."
    },
    {
        code: "const str = 'hello world'; str.____(' '); // ['hello', 'world']",
        answer: "split",
        language: "javascript",
        difficulty: "easy",
        hint: "Bir dizeyi belirtilen ayırıcıya göre alt dizelere böler."
    },
    {
        code: "const arr = ['a', 'b', 'c']; arr.____(', '); // 'a, b, c'",
        answer: "join",
        language: "javascript",
        difficulty: "easy",
        hint: "Bir dizinin tüm elemanlarını birleştirerek bir dize oluşturur."
    },
    {
        code: "const arr = [1, 2, 3]; arr.____(1, 1); // [1, 3]",
        answer: "splice",
        language: "javascript",
        difficulty: "medium",
        hint: "Dizinin elemanlarını kaldırır veya değiştirir."
    },
    {
        code: "const arr = [1, 2, 3]; arr.____(1, 2); // [2, 3]",
        answer: "slice",
        language: "javascript",
        difficulty: "medium",
        hint: "Bir dizinin bir bölümünün sığ bir kopyasını yeni bir diziye döndürür."
    },
    {
        code: "const num = 3.14159; num.____(2); // '3.14'",
        answer: "toFixed",
        language: "javascript",
        difficulty: "medium",
        hint: "Bir sayıyı sabit sayıda ondalık basamakla biçimlendirir."
    },
    {
        code: "const num = 123; num.____(); // '123'",
        answer: "toString",
        language: "javascript",
        difficulty: "easy",
        hint: "Bir sayıyı dizeye dönüştürür."
    },
    {
        code: "const str = '123'; ____(str); // 123",
        answer: "parseInt",
        language: "javascript",
        difficulty: "easy",
        hint: "Bir dizeyi ayrıştırır ve bir tamsayı döndürür."
    },
    {
        code: "const str = '3.14'; ____(str); // 3.14",
        answer: "parseFloat",
        language: "javascript",
        difficulty: "easy",
        hint: "Bir dizeyi ayrıştırır ve bir ondalık sayı döndürür."
    },
    {
        code: "____.random(); // 0 ve 1 arasında rastgele bir sayı",
        answer: "Math",
        language: "javascript",
        difficulty: "easy",
        hint: "Matematiksel işlemler için yerleşik bir nesne."
    },
    {
        code: "____.max(1, 2, 3); // 3",
        answer: "Math",
        language: "javascript",
        difficulty: "easy",
        hint: "Verilen sayılar arasındaki en büyüğü döndürür."
    },
    {
        code: "const p = new Promise((resolve, reject) => { ____('Error'); });",
        answer: "reject",
        language: "javascript",
        difficulty: "medium",
        hint: "Bir Promise'in reddedildiğini belirtir."
    },
    {
        code: "const obj = { a: 1, b: 2 }; const { a, b } = ____;",
        answer: "obj",
        language: "javascript",
        difficulty: "medium",
        hint: "Nesne yıkımı (destructuring)."
    },
    {
        code: "const arr = [1, 2, 3]; const [x, y, z] = ____;",
        answer: "arr",
        language: "javascript",
        difficulty: "medium",
        hint: "Dizi yıkımı (destructuring)."
    },
    {
        code: "const obj1 = { a: 1 }; const obj2 = { b: 2 }; const merged = { ...obj1, ...____ };",
        answer: "obj2",
        language: "javascript",
        difficulty: "medium",
        hint: "Nesneleri birleştirmek için yayma (spread) operatörü."
    },
    {
        code: "function sum(...args) { return args.reduce((a, b) => a + b); } sum(1, 2, ____); // 6",
        answer: "3",
        language: "javascript",
        difficulty: "medium",
        hint: "Kalan (rest) parametreleri."
    },
    {
        code: "my_list = [1, 2, 3]; my_list.____(1) # [2, 3]",
        answer: "remove",
        language: "python",
        difficulty: "easy",
        hint: "Bir listeden belirtilen değere sahip ilk öğeyi kaldırır."
    },
    {
        code: "my_list = [1, 2, 3]; my_list.____(0) # [2, 3]",
        answer: "pop",
        language: "python",
        difficulty: "easy",
        hint: "Belirtilen dizindeki öğeyi kaldırır ve döndürür."
    },
    {
        code: "my_string = 'hello'; my_string.____('l') # 2",
        answer: "count",
        language: "python",
        difficulty: "easy",
        hint: "Bir alt dizenin dizede kaç kez göründüğünü sayar."
    },
    {
        code: "my_string = '  hello  '; my_string.____() # 'hello'",
        answer: "strip",
        language: "python",
        difficulty: "easy",
        hint: "Dizenin başındaki ve sonundaki boşlukları kaldırır."
    },
    {
        code: "my_string = 'hello'; my_string.____('h') # True",
        answer: "startswith",
        language: "python",
        difficulty: "easy",
        hint: "Bir dizenin belirtilen bir önekle başlayıp başlamadığını kontrol eder."
    },
    {
        code: "my_string = 'hello'; my_string.____('o') # True",
        answer: "endswith",
        language: "python",
        difficulty: "easy",
        hint: "Bir dizenin belirtilen bir sonekle bitip bitmediğini kontrol eder."
    },
    {
        code: "my_list = [3, 1, 2]; my_list.____() # [1, 2, 3]",
        answer: "sort",
        language: "python",
        difficulty: "easy",
        hint: "Bir listeyi yerinde sıralar."
    },
    {
        code: "my_list = [1, 2, 3]; my_list.____() # [3, 2, 1]",
        answer: "reverse",
        language: "python",
        difficulty: "easy",
        hint: "Bir listenin öğelerini yerinde tersine çevirir."
    },
    {
        code: "my_dict = {'a': 1}; my_dict.____('a') # 1",
        answer: "get",
        language: "python",
        difficulty: "easy",
        hint: "Belirtilen anahtarın değerini döndürür."
    },
    {
        code: "my_dict = {'a': 1}; my_dict.____() # dict_items([('a', 1)])",
        answer: "items",
        language: "python",
        difficulty: "medium",
        hint: "Sözlüğün anahtar-değer çiftlerinin bir görünümünü döndürür."
    },
    {
        code: "my_set = {1, 2, 3}; my_set.____(3) # {1, 2}",
        answer: "remove",
        language: "python",
        difficulty: "easy",
        hint: "Bir kümeden belirtilen bir öğeyi kaldırır."
    },
    {
        code: "my_tuple = (1, 2, 3); my_tuple[____] # 2",
        answer: "1",
        language: "python",
        difficulty: "easy",
        hint: "Bir demetin belirtilen dizindeki öğesine erişir."
    },
    {
        code: "x = 5; x ____ 2 # 1",
        answer: "%",
        language: "python",
        difficulty: "easy",
        hint: "Mod alma operatörü, bölmenin kalanını döndürür."
    },
    {
        code: "x = 2; x ____ 3 # 8",
        answer: "**",
        language: "python",
        difficulty: "easy",
        hint: "Üs alma operatörü."
    },
    {
        code: "x = 10; x ____ 2 # 5",
        answer: "//",
        language: "python",
        difficulty: "easy",
        hint: "Tam bölme operatörü, ondalık kısmı atar."
    },
    {
        code: "a, b = 1, 2; a, b = b, ____ # a=2, b=1",
        answer: "a",
        language: "python",
        difficulty: "medium",
        hint: "Değişkenlerin değerlerini takas etme."
    },
    {
        code: "my_list = [1, 2, 3]; ____(my_list) # 6",
        answer: "sum",
        language: "python",
        difficulty: "easy",
        hint: "Bir yinelenebilirdeki öğelerin toplamını döndürür."
    },
    {
        code: "my_list = [1, 2, 3, 2]; ____(my_list) # {1, 2, 3}",
        answer: "set",
        language: "python",
        difficulty: "medium",
        hint: "Bir yinelenebilirden yinelenen öğeleri kaldırır."
    },
    {
        code: "def my_func(a, b=2): return a * b; my_func(____) # 6",
        answer: "3",
        language: "python",
        difficulty: "medium",
        hint: "Varsayılan argüman değerleri."
    },
    {
        code: "squares = [x**2 for x in ____(5)] # [0, 1, 4, 9, 16]",
        answer: "range",
        language: "python",
        difficulty: "medium",
        hint: "Liste üreteci (list comprehension)."
    },
    {
        code: "String str = \"hello\"; str.____(); // 5",
        answer: "length",
        language: "java",
        difficulty: "easy",
        hint: "Bir dizenin uzunluğunu döndürür."
    },
    {
        code: "String str = \"hello\"; str.____('e'); // 1",
        answer: "indexOf",
        language: "java",
        difficulty: "easy",
        hint: "Belirtilen bir karakterin ilk bulunduğu dizini döndürür."
    },
    {
        code: "String str = \"hello\"; str.____(); // \"HELLO\"",
        answer: "toUpperCase",
        language: "java",
        difficulty: "easy",
        hint: "Bir dizeyi büyük harflere dönüştürür."
    },
    {
        code: "String str = \"HELLO\"; str.____(); // \"hello\"",
        answer: "toLowerCase",
        language: "java",
        difficulty: "easy",
        hint: "Bir dizeyi küçük harflere dönüştürür."
    },
    {
        code: "String str1 = \"hello\"; String str2 = \"world\"; str1.____(str2); // \"helloworld\"",
        answer: "concat",
        language: "java",
        difficulty: "easy",
        hint: "İki dizeyi birleştirir."
    },
    {
        code: "ArrayList<String> list = new ArrayList<>(); list.____(\"A\");",
        answer: "add",
        language: "java",
        difficulty: "easy",
        hint: "Bir ArrayList'e bir öğe ekler."
    },
    {
        code: "ArrayList<String> list = new ArrayList<>(); list.add(\"A\"); list.____(0); // \"A\"",
        answer: "get",
        language: "java",
        difficulty: "easy",
        hint: "Bir ArrayList'in belirtilen dizindeki öğesini döndürür."
    },
    {
        code: "ArrayList<String> list = new ArrayList<>(); list.add(\"A\"); list.____(0, \"B\");",
        answer: "set",
        language: "java",
        difficulty: "medium",
        hint: "Bir ArrayList'in belirtilen dizindeki öğesini değiştirir."
    },
    {
        code: "ArrayList<String> list = new ArrayList<>(); list.add(\"A\"); list.____(0);",
        answer: "remove",
        language: "java",
        difficulty: "easy",
        hint: "Bir ArrayList'in belirtilen dizindeki öğesini kaldırır."
    },
    {
        code: "HashMap<String, String> map = new HashMap<>(); map.____(\"key\", \"value\");",
        answer: "put",
        language: "java",
        difficulty: "easy",
        hint: "Bir HashMap'e bir anahtar-değer çifti ekler."
    },
    {
        code: "HashMap<String, String> map = new HashMap<>(); map.put(\"key\", \"value\"); map.____(\"key\"); // \"value\"",
        answer: "get",
        language: "java",
        difficulty: "easy",
        hint: "Bir HashMap'ten belirtilen anahtarın değerini döndürür."
    },
    {
        code: "HashMap<String, String> map = new HashMap<>(); map.put(\"key\", \"value\"); map.____(\"key\");",
        answer: "remove",
        language: "java",
        difficulty: "easy",
        hint: "Bir HashMap'ten belirtilen anahtarın anahtar-değer çiftini kaldırır."
    },
    {
        code: "int x = 5; int y = 2; System.out.println(x ____ y); // 1",
        answer: "%",
        language: "java",
        difficulty: "easy",
        hint: "Mod alma operatörü, bölmenin kalanını döndürür."
    },
    {
        code: "int i = 0; i____; // i becomes 1",
        answer: "++",
        language: "java",
        difficulty: "easy",
        hint: "Artırma operatörü."
    },
    {
        code: "int i = 1; i____; // i becomes 0",
        answer: "--",
        language: "java",
        difficulty: "easy",
        hint: "Azaltma operatörü."
    },
    {
        code: "if (x > y) { ... } ____ { ... }",
        answer: "else",
        language: "java",
        difficulty: "easy",
        hint: "Bir if koşulu yanlış olduğunda yürütülen kod bloğu."
    },
    {
        code: "for (int i = 0; i < 5; i++) { System.out.println(____); }",
        answer: "i",
        language: "java",
        difficulty: "easy",
        hint: "Bir for döngüsündeki döngü değişkeni."
    },
    {
        code: "int i = 0; ____ (i < 5) { System.out.println(i); i++; }",
        answer: "while",
        language: "java",
        difficulty: "easy",
        hint: "Bir koşul doğru olduğu sürece bir kod bloğunu yürüten bir döngü."
    },
    {
        code: "public class MyClass { ____ String myField; }",
        answer: "public",
        language: "java",
        difficulty: "medium",
        hint: "Erişim belirleyicisi, herhangi bir yerden erişime izin verir."
    },
    {
        code: "public class MyClass { ____ void myMethod() {} }",
        answer: "private",
        language: "java",
        difficulty: "medium",
        hint: "Erişim belirleyicisi, yalnızca aynı sınıf içinden erişime izin verir."
    },
    {
        code: "SELECT ____ FROM Customers;",
        answer: "*",
        language: "sql",
        difficulty: "easy",
        hint: "Bir tablodaki tüm sütunları seçer."
    },
    {
        code: "SELECT DISTINCT ____ FROM Customers;",
        answer: "Country",
        language: "sql",
        difficulty: "easy",
        hint: "Yalnızca farklı (farklı) değerleri döndürür."
    },
    {
        code: "SELECT * FROM Customers WHERE ____ = 'USA';",
        answer: "Country",
        language: "sql",
        difficulty: "easy",
        hint: "Kayıtları filtrelemek için kullanılır."
    },
    {
        code: "SELECT * FROM Customers ORDER BY ____ DESC;",
        answer: "CustomerName",
        language: "sql",
        difficulty: "easy",
        hint: "Sonuç kümesini azalan sırada sıralar."
    },
    {
        code: "INSERT INTO Customers (CustomerName, City) ____ ('Cardinal', 'Stavanger');",
        answer: "VALUES",
        language: "sql",
        difficulty: "easy",
        hint: "Bir tabloya yeni kayıtlar eklemek için kullanılır."
    },
    {
        code: "UPDATE Customers SET ContactName = 'Alfred Schmidt' WHERE ____ = 1;",
        answer: "CustomerID",
        language: "sql",
        difficulty: "easy",
        hint: "Bir tablodaki mevcut kayıtları değiştirir."
    },
    {
        code: "DELETE FROM Customers WHERE ____ = 'Alfreds Futterkiste';",
        answer: "CustomerName",
        language: "sql",
        difficulty: "easy",
        hint: "Bir tablodaki mevcut kayıtları siler."
    },
    {
        code: "SELECT ____(Price) FROM Products;",
        answer: "MIN",
        language: "sql",
        difficulty: "easy",
        hint: "Bir sütundaki en küçük değeri döndürür."
    },
    {
        code: "SELECT ____(Price) FROM Products;",
        answer: "MAX",
        language: "sql",
        difficulty: "easy",
        hint: "Bir sütundaki en büyük değeri döndürür."
    },
    {
        code: "SELECT COUNT(____) FROM Products;",
        answer: "ProductID",
        language: "sql",
        difficulty: "easy",
        hint: "Belirtilen bir ölçütle eşleşen satır sayısını döndürür."
    },
    {
        code: "SELECT AVG(____) FROM Products;",
        answer: "Price",
        language: "sql",
        difficulty: "easy",
        hint: "Sayısal bir sütunun ortalama değerini döndürür."
    },
    {
        code: "SELECT SUM(____) FROM OrderDetails;",
        answer: "Quantity",
        language: "sql",
        difficulty: "easy",
        hint: "Sayısal bir sütunun toplamını döndürür."
    },
    {
        code: "SELECT * FROM Customers WHERE CustomerName ____ 'a%';",
        answer: "LIKE",
        language: "sql",
        difficulty: "medium",
        hint: "Bir sütunda bir desen aramak için kullanılır."
    },
    {
        code: "SELECT * FROM Customers WHERE Country IN ('Germany', 'France', '____');",
        answer: "UK",
        language: "sql",
        difficulty: "medium",
        hint: "WHERE yan tümcesinde birden çok değere izin verir."
    },
    {
        code: "SELECT * FROM Products WHERE Price ____ 10 AND Price <= 20;",
        answer: "BETWEEN",
        language: "sql",
        difficulty: "medium",
        hint: "Belirli bir aralıktaki değerleri seçer."
    },
    {
        code: "SELECT CustomerName AS Customer, ContactName AS ____ FROM Customers;",
        answer: "ContactPerson",
        language: "sql",
        difficulty: "medium",
        hint: "Bir sütun veya tablo için geçici bir ad oluşturur."
    },
    {
        code: "SELECT Orders.OrderID, Customers.CustomerName FROM Orders INNER ____ ON Orders.CustomerID = Customers.CustomerID;",
        answer: "JOIN",
        language: "sql",
        difficulty: "medium",
        hint: "İki veya daha fazla tablodaki satırları birleştirir."
    },
    {
        code: "SELECT CustomerName, COUNT(OrderID) FROM Customers LEFT JOIN Orders ON Customers.CustomerID=Orders.CustomerID ____ BY CustomerName;",
        answer: "GROUP",
        language: "sql",
        difficulty: "hard",
        hint: "Aynı değerlere sahip satırları özet satırlarında gruplandırır."
    },
    {
        code: "SELECT CustomerName FROM Customers ____ SELECT SupplierName FROM Suppliers;",
        answer: "UNION",
        language: "sql",
        difficulty: "hard",
        hint: "İki veya daha fazla SELECT ifadesinin sonuç kümesini birleştirir."
    },
    {
        code: "CREATE ____ Customers (CustomerID int, CustomerName varchar(255));",
        answer: "TABLE",
        language: "sql",
        difficulty: "easy",
        hint: "Veritabanında yeni bir tablo oluşturur."
    },
    {
        code: "<!____ html>",
        answer: "DOCTYPE",
        language: "html",
        difficulty: "easy",
        hint: "Belge türü bildirimini tanımlar."
    },
    {
        code: "<____ lang=\"en\">\n",
        answer: "html",
        language: "html",
        difficulty: "easy",
        hint: "Bir HTML belgesinin kök öğesidir."
    },
    {
        code: "<____><title>Page Title</title></____>",
        answer: "head",
        language: "html",
        difficulty: "easy",
        hint: "Belge için meta verileri (meta veriler) içerir."
    },
    {
        code: "<____><h1>My First Heading</h1></____>",
        answer: "body",
        language: "html",
        difficulty: "easy",
        hint: "Belgenin içeriğini tanımlar."
    },
    {
        code: "<a href=\"https://www.google.com\">Google</a>",
        answer: "Google",
        language: "html",
        difficulty: "easy",
        hint: "Bir köprü metni bağlantısı."
    },
    {
        code: "<img src=\"img.jpg\" alt=\"My Image\" width=\"104\" ____=\"142\">",
        answer: "height",
        language: "html",
        difficulty: "easy",
        hint: "Bir resmin yüksekliğini belirtir."
    },
    {
        code: "<p style=\"color:red;\">This is a red paragraph.</p>",
        answer: "red",
        language: "html",
        difficulty: "easy",
        hint: "Bir öğe için satır içi stil."
    },
    {
        code: "<ul><li>Coffee</li><li>Tea</li></ul>",
        answer: "Tea",
        language: "html",
        difficulty: "easy",
        hint: "Sırasız bir liste öğesi."
    },
    {
        code: "<ol><li>Coffee</li><li>Tea</li></ol>",
        answer: "Tea",
        language: "html",
        difficulty: "easy",
        hint: "Sıralı bir liste öğesi."
    },
    {
        code: "<table><tr><th>Firstname</th><th>Lastname</th></tr></table>",
        answer: "Lastname",
        language: "html",
        difficulty: "easy",
        hint: "Bir tablodaki başlık hücresi."
    },
    {
        code: "<table><tr><td>Jill</td><td>Smith</td></tr></table>",
        answer: "Smith",
        language: "html",
        difficulty: "easy",
        hint: "Bir tablodaki veri hücresi."
    },
    {
        code: "<form action=\"action_page.php\"><input type=\"submit\" value=\"Submit\"></form>",
        answer: "value",
        language: "html",
        difficulty: "medium",
        hint: "Bir giriş alanının değerini belirtir."
    },
    {
        code: "<input type=\"text\" name=\"firstname\" value=\"John\">",
        answer: "value",
        language: "html",
        difficulty: "easy",
        hint: "Bir giriş alanının başlangıç değerini belirtir."
    },
    {
        code: "<input type=\"radio\" name=\"gender\" value=\"male\"> Male<br>",
        answer: "Male",
        language: "html",
        difficulty: "easy",
        hint: "Bir radyo düğmesi için etiket."
    },
    {
        code: "<input type=\"checkbox\" name=\"vehicle\" value=\"Bike\"> I have a bike<br>",
        answer: "bike",
        language: "html",
        difficulty: "easy",
        hint: "Bir onay kutusu için etiket."
    },
    {
        code: "<select><option value=\"volvo\">Volvo</option><option value=\"saab\">Saab</option></select>",
        answer: "Saab",
        language: "html",
        difficulty: "easy",
        hint: "Açılır listedeki bir seçenek."
    },
    {
        code: "<textarea name=\"message\" rows=\"10\" cols=\"30\"></textarea>",
        answer: "cols",
        language: "html",
        difficulty: "medium",
        hint: "Bir metin alanının görünür genişliğini belirtir."
    },
    {
        code: "<button type=\"button\" onclick=\"alert('Hello world!')\">Click Me</button>",
        answer: "onclick",
        language: "html",
        difficulty: "medium",
        hint: "Bir düğmeye tıklandığında yürütülecek bir komut dosyası."
    },
    {
        code: "<div id=\"header\">...</div>",
        answer: "id",
        language: "html",
        difficulty: "easy",
        hint: "Bir öğe için benzersiz bir kimlik belirtir."
    },
    {
        code: "<div class=\"cities\">...</div>",
        answer: "class",
        language: "html",
        difficulty: "easy",
        hint: "Bir veya daha fazla öğe için bir sınıf adı belirtir."
    },
    {
        code: "p { color: blue; }",
        answer: "blue",
        language: "css",
        difficulty: "easy",
        hint: "Metnin rengini ayarlar."
    },
    {
        code: "body { background-color: lightblue; }",
        answer: "lightblue",
        language: "css",
        difficulty: "easy",
        hint: "Bir öğenin arka plan rengini ayarlar."
    },
    {
        code: "h1 { font-family: verdana; }",
        answer: "verdana",
        language: "css",
        difficulty: "easy",
        hint: "Metnin yazı tipini ayarlar."
    },
    {
        code: "p { font-size: 20px; }",
        answer: "20px",
        language: "css",
        difficulty: "easy",
        hint: "Metnin boyutunu ayarlar."
    },
    {
        code: "h1 { text-align: center; }",
        answer: "center",
        language: "css",
        difficulty: "easy",
        hint: "Metni yatay olarak hizalar."
    },
    {
        code: "p { font-weight: bold; }",
        answer: "bold",
        language: "css",
        difficulty: "easy",
        hint: "Metnin kalınlığını ayarlar."
    },
    {
        code: "p { font-style: italic; }",
        answer: "italic",
        language: "css",
        difficulty: "easy",
        hint: "Metnin stilini ayarlar."
    },
    {
        code: "a { text-decoration: none; }",
        answer: "none",
        language: "css",
        difficulty: "easy",
        hint: "Metin süslemesini kaldırır."
    },
    {
        code: "div { border: 1px solid black; }",
        answer: "solid",
        language: "css",
        difficulty: "easy",
        hint: "Kenarlık stilini ayarlar."
    },
    {
        code: "div { margin-top: 50px; }",
        answer: "50px",
        language: "css",
        difficulty: "easy",
        hint: "Bir öğenin üst kenar boşluğunu ayarlar."
    },
    {
        code: "div { padding-left: 25px; }",
        answer: "25px",
        language: "css",
        difficulty: "easy",
        hint: "Bir öğenin sol dolgusunu ayarlar."
    },
    {
        code: "img { width: 100%; }",
        answer: "100%",
        language: "css",
        difficulty: "easy",
        hint: "Bir öğenin genişliğini ayarlar."
    },
    {
        code: "img { height: auto; }",
        answer: "auto",
        language: "css",
        difficulty: "easy",
        hint: "Bir öğenin yüksekliğini otomatik olarak ayarlar."
    },
    {
        code: "ul { list-style-type: none; }",
        answer: "none",
        language: "css",
        difficulty: "medium",
        hint: "Liste öğesi işaretçisini kaldırır."
    },
    {
        code: "a:hover { color: red; }",
        answer: "hover",
        language: "css",
        difficulty: "easy",
        hint: "Kullanıcı fareyi bir öğenin üzerine getirdiğinde seçer."
    },
    {
        code: "p.error { color: red; }",
        answer: "error",
        language: "css",
        difficulty: "easy",
        hint: "Belirtilen sınıfa sahip öğeleri seçer."
    },
    {
        code: "#firstname { color: red; }",
        answer: "firstname",
        language: "css",
        difficulty: "easy",
        hint: "Belirtilen kimliğe sahip öğeyi seçer."
    },
    {
        code: "div { position: relative; }",
        answer: "relative",
        language: "css",
        difficulty: "medium",
        hint: "Bir öğenin konumlandırma yöntemini ayarlar."
    },
    {
        code: "div { z-index: -1; }",
        answer: "-1",
        language: "css",
        difficulty: "medium",
        hint: "Bir öğenin yığın sırasını belirtir."
    },
    {
        code: "div { display: flex; }",
        answer: "flex",
        language: "css",
        difficulty: "medium",
        hint: "Bir öğenin görüntüleme davranışını ayarlar."
    }
];

let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];
let currentHintUsed = false;

const codeSnippet = document.getElementById("code-snippet");
const answerInput = document.getElementById("answer-input");
const checkButton = document.getElementById("check-button");
const nextButton = document.getElementById("next-button");
const feedbackDiv = document.getElementById("feedback");
const scoreDisplay = document.getElementById("score");
const restartButton = document.getElementById("restart-button");
const hintButton = document.getElementById("hint-button");
const hintDisplay = document.getElementById("hint-display");
const languageFilter = document.getElementById("language-filter");
const difficultyFilter = document.getElementById("difficulty-filter");

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function filterQuestions() {
    const selectedLanguage = languageFilter.value;
    const selectedDifficulty = difficultyFilter.value;

    return questions.filter(q => {
        const languageMatch = selectedLanguage === "all" || q.language === selectedLanguage;
        const difficultyMatch = selectedDifficulty === "all" || q.difficulty === selectedDifficulty;
        return languageMatch && difficultyMatch;
    });
}

function displayQuestion() {
    if (currentQuestionIndex < shuffledQuestions.length) {
        const q = shuffledQuestions[currentQuestionIndex];
        codeSnippet.innerHTML = q.code.replace(/____/g, '<span class="missing-part">____</span>');
        codeSnippet.className = `language-${q.language}`;
        hljs.highlightElement(codeSnippet);
        answerInput.value = '';
        feedbackDiv.textContent = '';
        feedbackDiv.className = 'feedback';
        checkButton.classList.remove('hidden');
        nextButton.classList.add('hidden');
        hintButton.classList.remove('hidden');
        hintDisplay.classList.add('hidden');
        hintDisplay.textContent = '';
        currentHintUsed = false;
        answerInput.focus();
    } else {
        endGame();
    }
}

function checkAnswer() {
    const q = shuffledQuestions[currentQuestionIndex];
    const userAnswer = answerInput.value.trim();

    if (userAnswer === q.answer) {
        feedbackDiv.textContent = 'Doğru!';
        feedbackDiv.classList.remove('incorrect');
        feedbackDiv.classList.add('correct');
        score++;
        scoreDisplay.textContent = `Skor: ${score}`;
        checkButton.classList.add('hidden');
        nextButton.classList.remove('hidden');
        hintButton.classList.add('hidden');
    } else {
        feedbackDiv.textContent = `Yanlış! Doğru cevap: "${q.answer}"`;
        feedbackDiv.classList.remove('correct');
        feedbackDiv.classList.add('incorrect');
        checkButton.classList.add('hidden');
        nextButton.classList.remove('hidden');
        hintButton.classList.add('hidden');
    }
}

function showHint() {
    const q = shuffledQuestions[currentQuestionIndex];
    hintDisplay.textContent = `İpucu: ${q.hint}`;
    hintDisplay.classList.remove('hidden');
    currentHintUsed = true;
}

function nextQuestion() {
    currentQuestionIndex++;
    displayQuestion();
}

function endGame() {
    codeSnippet.innerHTML = '';
    answerInput.classList.add('hidden');
    checkButton.classList.add('hidden');
    nextButton.classList.add('hidden');
    hintButton.classList.add('hidden');
    hintDisplay.classList.add('hidden');
    feedbackDiv.textContent = `Oyun Bitti! Toplam Skorunuz: ${score}`;
    feedbackDiv.classList.remove('correct', 'incorrect');
    restartButton.classList.remove('hidden');
}

function startGame() {
    shuffledQuestions = shuffleArray(filterQuestions());
    currentQuestionIndex = 0;
    score = 0;
    scoreDisplay.textContent = `Skor: ${score}`;
    answerInput.classList.remove('hidden');
    restartButton.classList.add('hidden');
    displayQuestion();
}

checkButton.addEventListener('click', checkAnswer);
nextButton.addEventListener('click', nextQuestion);
restartButton.addEventListener('click', startGame);
hintButton.addEventListener('click', showHint);
languageFilter.addEventListener('change', startGame);
difficultyFilter.addEventListener('change', startGame);

answerInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter' && !checkButton.classList.contains('hidden')) {
        checkAnswer();
    } else if (event.key === 'Enter' && !nextButton.classList.contains('hidden')) {
        nextQuestion();
    }
});

// Initial game start
startGame();