# Правила Рефакторингу

## Основні Принципи

1. **Never break what works** - Якщо працює, не чіпай
2. **Small incremental changes** - По одній зміні за раз
3. **Test after each change** - Перевіряй після кожної зміни
4. **Comment old code, don't delete** - Коментуй старий код, не видаляй
5. **No inline styles** - Жодних інлайн стилів
6. **Document changes** - Коментуй що і чому змінив
7. **Team-scalable code** - Пиши код для команди, а не для себе

## Процес Рефакторингу

### Перед змінами:
- [ ] Переконайся що тести проходять
- [ ] Перевірь через Chrome DevTools
- [ ] Заплануй зміни по кроках

### Під час змін:
- [ ] Роби по одному файлу/компоненту
- [ ] Коментуй старий код `<!-- OLD: ... -->` або `/* OLD: ... */`
- [ ] Не видаляй робочий код поки новий не перевірений

### Після змін:
- [ ] Перевірь через Chrome DevTools
- [ ] Запусти тести
- [ ] Тільки після підтвердження - видаляй закоментований код

## Code Style

### HTML:
- ❌ БЕЗ інлайн стилів: `style="display: flex;"`
- ✅ Тільки CSS класи: `class="flex-container"`

### Images:
```html
<!-- OLD: <img src="..." alt="..." /> -->
<picture>
  <source media="(max-width: 480px)" srcset="...?w=320&h=240&fit=crop" />
  <source media="(max-width: 768px)" srcset="...?w=480&h=320&fit=crop" />
  <img 
    class="img-responsive" 
    src="...?w=600&h=400&fit=crop" 
    alt="Description"
    loading="lazy"
  />
</picture>
```

### CSS:
```css
/* OLD: .element { display: flex; gap: var(--space-16); } */
.flex-container {
  display: flex;
  gap: var(--space-16);
}
```

## Що НЕ ЧІПАТИ

- ✅ Header - не чіпати структуру
- ✅ Burger menu - не чіпати якщо працює
- ✅ Working features - не переписувати якщо працює

## Комунікація

- Якщо щось не зрозуміло - ЗАПИТАЙ
- Якщо знайшов проблему - ПОВІДОМ
- Якщо зламав - ВІДКАТИ або ВИПРАВ одразу
