 const colorPicker = document.getElementById('colorPicker');

    colorPicker.addEventListener('input', function () {
      const selectedColor = this.value;
      document.documentElement.style.setProperty('--main-color', selectedColor);
    });


    

   function searchText() {
  const input = document.getElementById("searchText").value.toLowerCase();
  const paragraph = document.getElementById("boody");
  
  if (input.trim() === "") {
    paragraph.innerHTML = paragraph;
    return;
  }

  const highlighted = originalText.replace(
    new RegExp(`(${input})`, "gi"),
    "<mark>$1</mark>"
  );

  paragraph.innerHTML = highlighted;
}
