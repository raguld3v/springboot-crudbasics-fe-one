1 — Create Spring Boot project
==============================

Fastest: use Spring Initializr ([https://start.spring.io](https://start.spring.io)) or create manually.

Properties:

*   Project: Maven
    
*   Language: Java
    
*   Spring Boot: 3.x (or latest 2.7+ if needed)
    
*   Packaging: Jar
    
*   Java: 17
    
*   Dependencies:
    
    *   Spring Web
        
    *   Spring Data JPA
        
    *   MySQL Driver
        
    *   Spring Boot DevTools (optional)
        

If using Spring Initializr, download and unzip. If manual, create pom.xml with these deps (snippet):

pom.xml (important deps only)

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML      `org.springframework.boot      spring-boot-starter-web      org.springframework.boot      spring-boot-starter-data-jpa      mysql      mysql-connector-j      runtime      org.springframework.boot      spring-boot-devtools      true`  

Project structure:

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   src/main/java/com/example/crud/    CrudApplication.java    model/Book.java    repository/BookRepository.java    service/BookService.java    controller/BookController.java  src/main/resources/application.properties   `

2 — Configure MySQL (application.properties)
============================================

src/main/resources/application.properties

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   spring.datasource.url=jdbc:mysql://localhost:3306/crud_db?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC  spring.datasource.username=root  spring.datasource.password=password  spring.jpa.hibernate.ddl-auto=update  spring.jpa.show-sql=true  spring.jpa.properties.hibernate.format_sql=true  # optional: change server port if needed  # server.port=8080   `

spring.jpa.hibernate.ddl-auto=update will create tables automatically while developing.

> If you used Docker command above, DB crud\_db exists and root/password match. If using local MySQL, create the DB:

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   CREATE DATABASE crud_db;   `

3 — Java code (copy/paste)
==========================

CrudApplication.java

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   package com.example.crud;  import org.springframework.boot.SpringApplication;  import org.springframework.boot.autoconfigure.SpringBootApplication;  @SpringBootApplication  public class CrudApplication {    public static void main(String[] args) {      SpringApplication.run(CrudApplication.class, args);    }  }   `

model/Book.java

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   package com.example.crud.model;  import jakarta.persistence.*;  @Entity  @Table(name = "books")  public class Book {    @Id    @GeneratedValue(strategy = GenerationType.IDENTITY)    private Long id;    private String title;    private String author;    private Double price;    // constructors    public Book() {}    public Book(String title, String author, Double price) {      this.title = title;      this.author = author;      this.price = price;    }    // getters & setters    public Long getId() { return id; }    public void setId(Long id) { this.id = id; }    public String getTitle() { return title; }    public void setTitle(String title) { this.title = title; }    public String getAuthor() { return author; }    public void setAuthor(String author) { this.author = author; }    public Double getPrice() { return price; }    public void setPrice(Double price) { this.price = price; }  }   `

(Using jakarta.persistence.\* for Spring Boot 3.x — use javax.persistence.\* if on older stack.)

repository/BookRepository.java

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   package com.example.crud.repository;  import com.example.crud.model.Book;  import org.springframework.data.jpa.repository.JpaRepository;  import org.springframework.stereotype.Repository;  @Repository  public interface BookRepository extends JpaRepository {    // extra queries if needed  }   `

service/BookService.java (simple service layer)

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   package com.example.crud.service;  import com.example.crud.model.Book;  import com.example.crud.repository.BookRepository;  import org.springframework.stereotype.Service;  import java.util.List;  import java.util.Optional;  @Service  public class BookService {    private final BookRepository repo;    public BookService(BookRepository repo) { this.repo = repo; }    public List findAll() { return repo.findAll(); }    public Optional findById(Long id) { return repo.findById(id); }    public Book save(Book book) { return repo.save(book); }    public void deleteById(Long id) { repo.deleteById(id); }  }   `

controller/BookController.java

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   package com.example.crud.controller;  import com.example.crud.model.Book;  import com.example.crud.service.BookService;  import org.springframework.http.ResponseEntity;  import org.springframework.web.bind.annotation.*;  import java.util.List;  @RestController  @RequestMapping("/api/books")  @CrossOrigin(origins = "*") // allow requests from frontend dev server  public class BookController {    private final BookService service;    public BookController(BookService service) { this.service = service; }    @GetMapping    public List getAll() { return service.findAll(); }    @GetMapping("/{id}")    public ResponseEntity getById(@PathVariable Long id) {      return service.findById(id)        .map(ResponseEntity::ok)        .orElse(ResponseEntity.notFound().build());    }    @PostMapping    public ResponseEntity create(@RequestBody Book book) {      Book saved = service.save(book);      return ResponseEntity.ok(saved);    }    @PutMapping("/{id}")    public ResponseEntity update(@PathVariable Long id, @RequestBody Book book) {      return service.findById(id).map(existing -> {        existing.setTitle(book.getTitle());        existing.setAuthor(book.getAuthor());        existing.setPrice(book.getPrice());        Book updated = service.save(existing);        return ResponseEntity.ok(updated);      }).orElse(ResponseEntity.notFound().build());    }    @DeleteMapping("/{id}")    public ResponseEntity delete(@PathVariable Long id) {      return service.findById(id).map(b -> {        service.deleteById(id);        return ResponseEntity.ok().build();      }).orElse(ResponseEntity.notFound().build());    }  }   `

4 — Run the backend
===================

From project root:

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   mvn clean spring-boot:run   `

If all good, console shows Spring started on port 8080 and JPA creates books table.

Test API quickly:

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   # list (empty)  curl http://localhost:8080/api/books  # create  curl -X POST -H "Content-Type: application/json" -d '{"title":"Java Basics","author":"You","price":199.0}' http://localhost:8080/api/books   `

5 — Minimal vanilla-JS frontend
===============================

Create frontend/index.html (you can open it directly in browser or serve via simple http server).

index.html

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML    ``Books CRUD    </div><div class="slate-code_line">    body{font-family:system-ui,Segoe UI; padding:20px;max-width:900px}</div><div class="slate-code_line">    table{width:100%;border-collapse:collapse;margin-top:10px}</div><div class="slate-code_line">    td,th{border:1px solid #ddd;padding:8px}</div><div class="slate-code_line">    input{padding:6px;margin:4px}</div><div class="slate-code_line">        Books CRUD ----------                              Save      Cancel      ID  Title  Author  Price  Actions  </div><div class="slate-code_line">const API = &#x27;http://localhost:8080/api/books&#x27;;</div><div class="slate-code_line"></div><div class="slate-code_line">async function fetchBooks(){</div><div class="slate-code_line">  const res = await fetch(API);</div><div class="slate-code_line">  const data = await res.json();</div><div class="slate-code_line">  const tbody = document.querySelector(&#x27;#booksTable tbody&#x27;);</div><div class="slate-code_line">  tbody.innerHTML = &#x27;&#x27;;</div><div class="slate-code_line">  data.forEach(b => {</div><div class="slate-code_line">    const tr = document.createElement(&#x27;tr&#x27;);</div><div class="slate-code_line">    tr.innerHTML = `</div><div class="slate-code_line">      <td>${b.id}</td></div><div class="slate-code_line">      <td>${escapeHtml(b.title)}</td></div><div class="slate-code_line">      <td>${escapeHtml(b.author)}</td></div><div class="slate-code_line">      <td>${b.price}</td></div><div class="slate-code_line">      <td></div><div class="slate-code_line">        <button onclick="editBook(${b.id})">Edit</button></div><div class="slate-code_line">        <button onclick="deleteBook(${b.id})">Delete</button></div><div class="slate-code_line">      </td></div><div class="slate-code_line">    `;</div><div class="slate-code_line">    tbody.appendChild(tr);</div><div class="slate-code_line">  });</div><div class="slate-code_line">}</div><div class="slate-code_line"></div><div class="slate-code_line">function escapeHtml(s){ return (s+&#x27;&#x27;).replace(/[&<>"&#x27;]/g, c=>({ &#x27;&&#x27;:&#x27;&amp;&#x27;,&#x27;<&#x27;:&#x27;&lt;&#x27;,&#x27;>&#x27;:&#x27;&gt;&#x27;,&#x27;"&#x27;:&#x27;&quot;&#x27;,"&#x27;":&#x27;&#39;&#x27; })[c]); }</div><div class="slate-code_line"></div><div class="slate-code_line">document.getElementById(&#x27;bookForm&#x27;).addEventListener(&#x27;submit&#x27;, async (e)=>{</div><div class="slate-code_line">  e.preventDefault();</div><div class="slate-code_line">  const id = document.getElementById(&#x27;bookId&#x27;).value;</div><div class="slate-code_line">  const payload = {</div><div class="slate-code_line">    title: document.getElementById(&#x27;title&#x27;).value,</div><div class="slate-code_line">    author: document.getElementById(&#x27;author&#x27;).value,</div><div class="slate-code_line">    price: parseFloat(document.getElementById(&#x27;price&#x27;).value)</div><div class="slate-code_line">  };</div><div class="slate-code_line"></div><div class="slate-code_line">  if(id){</div><div class="slate-code_line">    // update</div><div class="slate-code_line">    await fetch(`${API}/${id}`, {</div><div class="slate-code_line">      method: &#x27;PUT&#x27;,</div><div class="slate-code_line">      headers:{&#x27;Content-Type&#x27;:&#x27;application/json&#x27;},</div><div class="slate-code_line">      body: JSON.stringify(payload)</div><div class="slate-code_line">    });</div><div class="slate-code_line">  } else {</div><div class="slate-code_line">    // create</div><div class="slate-code_line">    await fetch(API, {</div><div class="slate-code_line">      method: &#x27;POST&#x27;,</div><div class="slate-code_line">      headers:{&#x27;Content-Type&#x27;:&#x27;application/json&#x27;},</div><div class="slate-code_line">      body: JSON.stringify(payload)</div><div class="slate-code_line">    });</div><div class="slate-code_line">  }</div><div class="slate-code_line">  clearForm();</div><div class="slate-code_line">  fetchBooks();</div><div class="slate-code_line">});</div><div class="slate-code_line"></div><div class="slate-code_line">document.getElementById(&#x27;cancelEdit&#x27;).addEventListener(&#x27;click&#x27;, clearForm);</div><div class="slate-code_line"></div><div class="slate-code_line">function clearForm(){</div><div class="slate-code_line">  document.getElementById(&#x27;bookId&#x27;).value = &#x27;&#x27;;</div><div class="slate-code_line">  document.getElementById(&#x27;title&#x27;).value = &#x27;&#x27;;</div><div class="slate-code_line">  document.getElementById(&#x27;author&#x27;).value = &#x27;&#x27;;</div><div class="slate-code_line">  document.getElementById(&#x27;price&#x27;).value = &#x27;&#x27;;</div><div class="slate-code_line">  document.getElementById(&#x27;cancelEdit&#x27;).style.display = &#x27;none&#x27;;</div><div class="slate-code_line">}</div><div class="slate-code_line"></div><div class="slate-code_line">async function editBook(id){</div><div class="slate-code_line">  const res = await fetch(`${API}/${id}`);</div><div class="slate-code_line">  if(!res.ok){ alert(&#x27;Book not found&#x27;); return; }</div><div class="slate-code_line">  const b = await res.json();</div><div class="slate-code_line">  document.getElementById(&#x27;bookId&#x27;).value = b.id;</div><div class="slate-code_line">  document.getElementById(&#x27;title&#x27;).value = b.title;</div><div class="slate-code_line">  document.getElementById(&#x27;author&#x27;).value = b.author;</div><div class="slate-code_line">  document.getElementById(&#x27;price&#x27;).value = b.price;</div><div class="slate-code_line">  document.getElementById(&#x27;cancelEdit&#x27;).style.display = &#x27;inline&#x27;;</div><div class="slate-code_line">}</div><div class="slate-code_line"></div><div class="slate-code_line">async function deleteBook(id){</div><div class="slate-code_line">  if(!confirm(&#x27;Delete this book?&#x27;)) return;</div><div class="slate-code_line">  await fetch(`${API}/${id}`, { method: &#x27;DELETE&#x27; });</div><div class="slate-code_line">  fetchBooks();</div><div class="slate-code_line">}</div><div class="slate-code_line"></div><div class="slate-code_line">// initial load</div><div class="slate-code_line">fetchBooks();</div><div class="slate-code_line">``

**Important:** If you open index.html with file:// protocol, some browsers restrict fetch() to http://localhost:8080 (CORS is allowed because controller has @CrossOrigin("\*")) — but sometimes browser blocks local file requests. Best serve it with a tiny server:

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   # from frontend folder  python3 -m http.server 5500  # then open http://localhost:5500/index.html   `

6 — CORS & ports (quick note)
=============================

We added @CrossOrigin("\*") on controller so requests from your frontend are allowed. For production you should set specific origins rather than \*.

Backend default port: 8080. If you change it, update API constant in frontend.

7 — Quick testing checklist
===========================

1.  Start MySQL (or Docker).
    
2.  Start Spring Boot: mvn spring-boot:run.
    
3.  Open Postman or curl to http://localhost:8080/api/books.
    
4.  Serve frontend: python -m http.server 5500 and open http://localhost:5500.
    

8 — Troubleshooting common issues
=================================

*   **DB connection failed**: check application.properties credentials, hostname, port; check MySQL is running; check firewall.
    
*   **Table not created**: check spring.jpa.hibernate.ddl-auto=update and console logs for errors.
    
*   **CORS error**: ensure @CrossOrigin is present or configure global CORS.
    
*   **JSON parse error**: Content-Type header must be application/json for POST/PUT.
    

9 — Next small improvements (you can ask me to do any now)
==========================================================

*   Add validation (e.g., @Valid + @NotBlank) and return proper error messages.
    
*   Add DTOs and ModelMapper (avoid exposing entity directly).
    
*   Add pagination for GET list.
    
*   Add a better UI (Vanilla + Bootstrap) or convert to React.
    
*   Add authentication (JWT).
    
*   Dockerize the app + MySQL.
    
*   Write unit & integration tests.
    

10 — Summary + what to do now
=============================

You now have everything to build a working CRUD app today:

*   Project skeleton + dependencies
    
*   Model → Repository → Service → Controller (REST)
    
*   MySQL config
    
*   Minimal vanilla JS frontend with fetch