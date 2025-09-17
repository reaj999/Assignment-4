function  onlyCharacter( str ) {
          if (typeof str !== "string"){
                return "Invalid";
          }
        let result = "";

        for (let i = 0; i < str.length; i++) {
            let char = str[i];
            if (char !== " "){
                result += char.toUpperCase();
            }
        }
        return result;
}
