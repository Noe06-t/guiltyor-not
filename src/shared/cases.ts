import type { Locale } from './i18n';

export type LocalizedText = Record<Locale, string>;

export type Case = {
  id: number;
  facts: LocalizedText;
  plaintiff: LocalizedText;
  defense: LocalizedText;
};

export type LocalizedCase = {
  id: number;
  facts: string;
  plaintiff: string;
  defense: string;
};

// All cases are fictional. None references a real person or event. The goal:
// a genuinely divisive moral dilemma with no clearly right answer, without
// violent or shocking details.
export const CASES: Case[] = [
  {
    id: 1,
    facts: {
      en: "During an accident, a woman could only help in one place at a time: her own dog, or a stranger's child in danger. She chose her dog. The child later died despite rescuers' efforts.",
      fr: "Lors d'un accident, une femme ne pouvait intervenir qu'à un seul endroit : son propre chien, ou l'enfant d'un inconnu en danger. Elle a choisi son chien. L'enfant est décédé malgré les efforts des secours.",
      es: 'Durante un accidente, una mujer solo podía ayudar en un lugar a la vez: su propio perro, o el hijo de un desconocido en peligro. Eligió a su perro. El niño murió después, a pesar de los esfuerzos de los rescatistas.',
      pt: 'Durante um acidente, uma mulher só podia ajudar em um lugar por vez: seu próprio cachorro, ou o filho de um estranho em perigo. Ela escolheu o cachorro. A criança morreu depois, apesar dos esforços dos socorristas.',
    },
    plaintiff: {
      en: 'She chose an animal over a child, and a child died because of it.',
      fr: "Elle a choisi un animal plutôt qu'un enfant, et un enfant en est mort.",
      es: 'Eligió a un animal antes que a un niño, y un niño murió por eso.',
      pt: 'Ela escolheu um animal em vez de uma criança, e uma criança morreu por isso.',
    },
    defense: {
      en: "Panic doesn't leave room for a moral calculation; she acted on pure instinct.",
      fr: 'La panique ne laisse pas de place à un calcul moral ; elle a agi par pur instinct.',
      es: 'El pánico no deja espacio para un cálculo moral; actuó por puro instinto.',
      pt: 'O pânico não deixa espaço para cálculos morais; ela agiu por puro instinto.',
    },
  },
  {
    id: 2,
    facts: {
      en: 'A man was a match for a kidney transplant for his sick mother. His wife, who also has kidney disease, was a match for him too. He gave his kidney to his mother, who had no other option, leaving his wife to keep waiting.',
      fr: "Un homme était compatible pour donner un rein à sa mère malade. Sa femme, elle aussi atteinte d'une maladie rénale, était également compatible avec lui. Il a donné son rein à sa mère, qui n'avait aucune autre option, laissant sa femme continuer d'attendre.",
      es: 'Un hombre era compatible para donar un riñón a su madre enferma. Su esposa, que también tiene una enfermedad renal, también era compatible con él. Le dio su riñón a su madre, que no tenía otra opción, y dejó a su esposa esperando.',
      pt: 'Um homem era compatível para doar um rim à mãe doente. Sua esposa, que também tem doença renal, também era compatível com ele. Ele deu o rim à mãe, que não tinha outra opção, deixando a esposa à espera.',
    },
    plaintiff: {
      en: 'He chose his mother over his own wife, who now has to wait indefinitely.',
      fr: 'Il a choisi sa mère plutôt que sa propre femme, qui doit maintenant attendre indéfiniment.',
      es: 'Eligió a su madre antes que a su propia esposa, que ahora debe esperar indefinidamente.',
      pt: 'Ele escolheu a mãe em vez da própria esposa, que agora precisa esperar indefinidamente.',
    },
    defense: {
      en: 'His mother had no other possible donor; his wife still has other paths forward.',
      fr: "Sa mère n'avait aucun autre donneur possible ; sa femme a encore d'autres solutions.",
      es: 'Su madre no tenía ningún otro donante posible; su esposa todavía tiene otras opciones.',
      pt: 'Sua mãe não tinha nenhum outro doador possível; sua esposa ainda tem outras opções.',
    },
  },
  {
    id: 3,
    facts: {
      en: "A woman sold the family home to pay for her father's care, without telling her siblings, who had been counting on inheriting it.",
      fr: 'Une femme a vendu la maison familiale pour payer les soins de son père, sans en parler à ses frères et sœurs, qui comptaient en hériter.',
      es: 'Una mujer vendió la casa familiar para pagar el cuidado de su padre, sin avisar a sus hermanos, que contaban con heredarla.',
      pt: 'Uma mulher vendeu a casa da família para pagar os cuidados do pai, sem avisar os irmãos, que contavam em herdá-la.',
    },
    plaintiff: {
      en: "She made a decision that affected everyone's inheritance without even asking.",
      fr: "Elle a pris une décision qui affectait l'héritage de tout le monde sans même demander leur avis.",
      es: 'Tomó una decisión que afectaba la herencia de todos sin siquiera consultarlos.',
      pt: 'Ela tomou uma decisão que afetava a herança de todos sem nem perguntar.',
    },
    defense: {
      en: "Her father's care couldn't wait for a family meeting that might never have happened.",
      fr: "Les soins de son père ne pouvaient pas attendre une réunion de famille qui n'aurait peut-être jamais eu lieu.",
      es: 'El cuidado de su padre no podía esperar a una reunión familiar que quizás nunca se habría dado.',
      pt: 'Os cuidados do pai não podiam esperar por uma reunião de família que talvez nunca acontecesse.',
    },
  },
  {
    id: 4,
    facts: {
      en: 'A couple learned their child had severe medical needs. The father left, saying he never agreed to a life this hard, but kept paying part of the costs.',
      fr: "Un couple a appris que leur enfant avait d'importants besoins médicaux. Le père est parti, disant qu'il n'avait jamais accepté une vie aussi difficile, mais il continue de payer une partie des frais.",
      es: 'Una pareja se enteró de que su hijo tenía necesidades médicas graves. El padre se fue, diciendo que nunca aceptó una vida tan difícil, pero sigue pagando parte de los gastos.',
      pt: 'Um casal descobriu que o filho tinha necessidades médicas graves. O pai saiu de casa, dizendo que nunca concordou com uma vida tão difícil, mas continua pagando parte das despesas.',
    },
    plaintiff: {
      en: "Abandoning a child with disabilities is still abandoning him, no matter what checks still arrive.",
      fr: "Abandonner un enfant handicapé reste un abandon, peu importe les chèques qui continuent d'arriver.",
      es: 'Abandonar a un hijo con discapacidad sigue siendo abandono, sin importar los cheques que sigan llegando.',
      pt: 'Abandonar um filho com deficiência ainda é abandono, não importa os cheques que continuem chegando.',
    },
    defense: {
      en: "He never consented to raising a child with needs like these, and he's still paying his share.",
      fr: "Il n'a jamais accepté d'élever un enfant avec de tels besoins, et il continue de payer sa part.",
      es: 'Nunca aceptó criar a un hijo con necesidades así, y sigue pagando su parte.',
      pt: 'Ele nunca concordou em criar um filho com essas necessidades, e ainda paga a sua parte.',
    },
  },
  {
    id: 5,
    facts: {
      en: 'A woman married a man 30 years older than her, insisting she was happy. Her parents disinherited her, convinced he was exploiting her.',
      fr: "Une femme a épousé un homme 30 ans plus âgé qu'elle, assurant qu'elle était heureuse. Ses parents l'ont déshéritée, convaincus qu'il profitait d'elle.",
      es: 'Una mujer se casó con un hombre 30 años mayor que ella, insistiendo en que era feliz. Sus padres la desheredaron, convencidos de que él se aprovechaba de ella.',
      pt: 'Uma mulher se casou com um homem 30 anos mais velho, insistindo que era feliz. Os pais a deserdaram, convencidos de que ele estava se aproveitando dela.',
    },
    plaintiff: {
      en: 'A thirty-year age gap like that is a textbook sign of exploitation, whatever she says.',
      fr: "Un écart d'âge de trente ans comme celui-là est un signe classique d'exploitation, quoi qu'elle en dise.",
      es: 'Una diferencia de edad de treinta años como esa es una señal clásica de abuso, diga lo que diga ella.',
      pt: 'Uma diferença de idade de trinta anos assim é um sinal clássico de exploração, diga ela o que disser.',
    },
    defense: {
      en: "It's her life and her choice; her parents punished her for a decision that was never theirs to make.",
      fr: "C'est sa vie et son choix ; ses parents l'ont punie pour une décision qui n'était jamais la leur à prendre.",
      es: 'Es su vida y su decisión; sus padres la castigaron por una decisión que nunca les correspondía a ellos.',
      pt: 'É a vida e a escolha dela; os pais a puniram por uma decisão que nunca foi deles tomar.',
    },
  },
  {
    id: 6,
    facts: {
      en: "A mother told her 18-year-old the truth, that he was adopted, after promising her husband she never would. The child's biological family had known about him all along.",
      fr: 'Une mère a dit la vérité à son fils de 18 ans — qu\'il était adopté — après avoir promis à son mari de ne jamais le révéler. La famille biologique de l\'enfant était au courant depuis toujours.',
      es: 'Una madre le dijo la verdad a su hijo de 18 años, que había sido adoptado, después de prometerle a su esposo que nunca lo haría. La familia biológica del niño lo sabía desde siempre.',
      pt: 'Uma mãe contou a verdade ao filho de 18 anos, que ele era adotado, depois de prometer ao marido que nunca faria isso. A família biológica da criança sabia disso desde sempre.',
    },
    plaintiff: {
      en: 'She broke a direct promise to her husband and sprang the truth on her son without warning.',
      fr: 'Elle a rompu une promesse directe faite à son mari et a révélé la vérité à son fils sans aucun avertissement.',
      es: 'Rompió una promesa directa a su esposo y le soltó la verdad a su hijo sin ninguna advertencia.',
      pt: 'Ela quebrou uma promessa direta ao marido e revelou a verdade ao filho sem nenhum aviso.',
    },
    defense: {
      en: "An adult son has the right to know who he is; the secret was never really hers to keep forever.",
      fr: "Un fils adulte a le droit de savoir qui il est ; ce secret n'était jamais vraiment le sien à garder pour toujours.",
      es: 'Un hijo adulto tiene derecho a saber quién es; ese secreto nunca fue realmente suyo para guardarlo para siempre.',
      pt: 'Um filho adulto tem o direito de saber quem é; o segredo nunca foi realmente dela para guardar para sempre.',
    },
  },
  {
    id: 7,
    facts: {
      en: "A son refused to pay for his father's care, a father who had abandoned him as a child. His siblings, who never helped either, call him selfish.",
      fr: "Un fils a refusé de payer les soins de son père, qui l'avait abandonné enfant. Ses frères et sœurs, qui n'ont jamais aidé non plus, le qualifient d'égoïste.",
      es: 'Un hijo se negó a pagar el cuidado de su padre, que lo había abandonado de niño. Sus hermanos, que tampoco ayudaron nunca, lo llaman egoísta.',
      pt: 'Um filho se recusou a pagar os cuidados do pai, que o abandonara quando criança. Os irmãos, que também nunca ajudaram, o chamam de egoísta.',
    },
    plaintiff: {
      en: 'A father, however flawed, still deserves basic care from his own children.',
      fr: 'Un père, même imparfait, mérite tout de même des soins de base de la part de ses propres enfants.',
      es: 'Un padre, aunque imperfecto, todavía merece cuidados básicos por parte de sus propios hijos.',
      pt: 'Um pai, mesmo imperfeito, ainda merece cuidados básicos dos próprios filhos.',
    },
    defense: {
      en: "A man who abandoned his son owes him the relationship first; money isn't owed to someone who gave nothing.",
      fr: "Un homme qui a abandonné son fils lui doit d'abord une relation ; on ne doit pas d'argent à quelqu'un qui n'a rien donné.",
      es: 'Un hombre que abandonó a su hijo le debe primero una relación; no se le debe dinero a alguien que no dio nada.',
      pt: 'Um homem que abandonou o filho deve a ele primeiro um relacionamento; não se deve dinheiro a quem não deu nada.',
    },
  },
  {
    id: 8,
    facts: {
      en: "A sister received her mother's entire inheritance because she was the one who cared for her for ten years. The other children now want their share.",
      fr: "Une sœur a reçu tout l'héritage de leur mère parce que c'est elle qui s'en est occupée pendant dix ans. Les autres enfants réclament maintenant leur part.",
      es: 'Una hermana recibió toda la herencia de su madre porque fue ella quien la cuidó durante diez años. Los otros hijos ahora quieren su parte.',
      pt: 'Uma irmã recebeu toda a herança da mãe porque foi ela quem cuidou da mãe por dez anos. Os outros filhos agora querem a parte deles.',
    },
    plaintiff: {
      en: 'An inheritance belongs to all the children equally, by rule, not by who showed up.',
      fr: "Un héritage appartient à tous les enfants de façon égale, par principe, pas selon qui s'est présenté.",
      es: 'Una herencia pertenece a todos los hijos por igual, por regla, no según quién estuvo presente.',
      pt: 'Uma herança pertence a todos os filhos igualmente, por regra, não por quem apareceu.',
    },
    defense: {
      en: 'Ten years of actual care is worth more than a name on a family tree.',
      fr: 'Dix ans de soins réels valent plus qu\'un nom sur un arbre généalogique.',
      es: 'Diez años de cuidado real valen más que un nombre en un árbol genealógico.',
      pt: 'Dez anos de cuidado real valem mais do que um nome numa árvore genealógica.',
    },
  },
  {
    id: 9,
    facts: {
      en: 'An aunt raised her nephews for years. When their mother returns and wants them back, the aunt refuses, believing the mother is no longer fit to protect them.',
      fr: 'Une tante a élevé ses neveux pendant des années. Quand leur mère revient et veut les récupérer, la tante refuse, estimant que la mère n\'est plus en mesure de les protéger.',
      es: 'Una tía crió a sus sobrinos durante años. Cuando su madre vuelve y los quiere recuperar, la tía se niega, creyendo que la madre ya no está en condiciones de protegerlos.',
      pt: 'Uma tia criou os sobrinhos por anos. Quando a mãe deles volta e quer recuperá-los, a tia se recusa, acreditando que a mãe não está mais apta a protegê-los.',
    },
    plaintiff: {
      en: "A mother has the right to her own children; the aunt isn't the one who gets to decide otherwise.",
      fr: "Une mère a le droit de récupérer ses propres enfants ; ce n'est pas à la tante de décider du contraire.",
      es: 'Una madre tiene derecho a sus propios hijos; no es la tía quien debe decidir lo contrario.',
      pt: 'Uma mãe tem direito aos próprios filhos; não é a tia quem deve decidir o contrário.',
    },
    defense: {
      en: "Years of actual parenting built a bond that can't just be handed back on a parent's say-so.",
      fr: "Des années à élever réellement ces enfants ont créé un lien qu'on ne peut pas rendre simplement sur la parole d'un parent.",
      es: 'Años de crianza real crearon un vínculo que no se puede devolver solo porque un padre lo diga.',
      pt: 'Anos de criação real criaram um vínculo que não pode simplesmente ser devolvido porque um dos pais pediu.',
    },
  },
  {
    id: 10,
    facts: {
      en: "A man married a woman he didn't love, to save his family's struggling business. She accepted, believing he genuinely loved her.",
      fr: "Un homme a épousé une femme qu'il n'aimait pas, pour sauver l'entreprise familiale en difficulté. Elle a accepté, persuadée qu'il l'aimait vraiment.",
      es: 'Un hombre se casó con una mujer a la que no amaba, para salvar el negocio familiar en dificultades. Ella aceptó, convencida de que él realmente la amaba.',
      pt: 'Um homem se casou com uma mulher que não amava, para salvar o negócio da família em dificuldades. Ela aceitou, convencida de que ele realmente a amava.',
    },
    plaintiff: {
      en: 'He let her believe in a love that never existed, to serve his own financial interest.',
      fr: "Il l'a laissée croire à un amour qui n'a jamais existé, pour servir son propre intérêt financier.",
      es: 'Dejó que ella creyera en un amor que nunca existió, para servir a su propio interés financiero.',
      pt: 'Ele deixou ela acreditar em um amor que nunca existiu, para servir ao próprio interesse financeiro.',
    },
    defense: {
      en: "Saving a family's livelihood is a real sacrifice, and he never lied about anything but his feelings.",
      fr: "Sauver les moyens de subsistance d'une famille est un vrai sacrifice, et il n'a menti sur rien d'autre que ses sentiments.",
      es: 'Salvar el sustento de una familia es un sacrificio real, y nunca mintió sobre nada más que sus sentimientos.',
      pt: 'Salvar o sustento de uma família é um sacrifício real, e ele nunca mentiu sobre nada além dos próprios sentimentos.',
    },
  },
  {
    id: 11,
    facts: {
      en: 'An entrepreneur shut down his profitable company to sell its assets to a competitor, pocketing millions while 300 employees lost their jobs.',
      fr: "Un entrepreneur a fermé son entreprise rentable pour en vendre les actifs à un concurrent, empochant des millions pendant que 300 employés perdaient leur emploi.",
      es: 'Un empresario cerró su empresa rentable para vender sus activos a un competidor, embolsándose millones mientras 300 empleados perdían su trabajo.',
      pt: 'Um empresário fechou sua empresa rentável para vender os ativos a um concorrente, embolsando milhões enquanto 300 funcionários perdiam o emprego.',
    },
    plaintiff: {
      en: "He destroyed 300 livelihoods for profit he didn't even need.",
      fr: "Il a détruit les moyens de subsistance de 300 personnes pour un profit dont il n'avait même pas besoin.",
      es: 'Destruyó el sustento de 300 personas por una ganancia que ni siquiera necesitaba.',
      pt: 'Ele destruiu o sustento de 300 pessoas por um lucro de que nem precisava.',
    },
    defense: {
      en: "It's his company and his legal right to sell it however benefits him most.",
      fr: "C'est son entreprise et son droit légal de la vendre comme ça l'avantage le plus.",
      es: 'Es su empresa y su derecho legal venderla de la forma que más le beneficie.',
      pt: 'É a empresa dele e seu direito legal vendê-la da forma que mais o beneficie.',
    },
  },
  {
    id: 12,
    facts: {
      en: "A man won the lottery with a ticket bought using the couple's shared money. He claims the ticket is his alone because he physically bought it, and refuses to split the winnings.",
      fr: "Un homme a gagné à la loterie avec un billet acheté avec l'argent commun du couple. Il affirme que le billet est le sien seul parce qu'il l'a physiquement acheté, et refuse de partager les gains.",
      es: 'Un hombre ganó la lotería con un billete comprado con el dinero común de la pareja. Afirma que el billete es solo suyo porque él lo compró físicamente, y se niega a compartir las ganancias.',
      pt: 'Um homem ganhou na loteria com um bilhete comprado com o dinheiro comum do casal. Ele afirma que o bilhete é só dele porque foi ele quem comprou fisicamente, e se recusa a dividir o prêmio.',
    },
    plaintiff: {
      en: 'Money from a shared account buys a shared ticket; the win belongs to both of them.',
      fr: "L'argent d'un compte commun achète un billet commun ; le gain leur appartient à tous les deux.",
      es: 'El dinero de una cuenta compartida compra un billete compartido; la ganancia les pertenece a ambos.',
      pt: 'Dinheiro de uma conta compartilhada compra um bilhete compartilhado; o prêmio pertence aos dois.',
    },
    defense: {
      en: "He's the one who bought it and checked the numbers; luck doesn't split by bank account.",
      fr: "C'est lui qui l'a acheté et vérifié les numéros ; la chance ne se partage pas selon le compte en banque.",
      es: 'Fue él quien lo compró y revisó los números; la suerte no se divide según la cuenta bancaria.',
      pt: 'Foi ele quem comprou e checou os números; a sorte não se divide por conta bancária.',
    },
  },
  {
    id: 13,
    facts: {
      en: "A daughter discovered her father had left most of his estate to a charity. She is contesting the will, believing he was manipulated when he wrote it.",
      fr: "Une fille a découvert que son père avait légué la majeure partie de ses biens à une association caritative. Elle conteste le testament, pensant qu'il a été manipulé en le rédigeant.",
      es: 'Una hija descubrió que su padre había dejado la mayor parte de su patrimonio a una organización benéfica. Está impugnando el testamento, creyendo que fue manipulado al escribirlo.',
      pt: 'Uma filha descobriu que o pai havia deixado a maior parte dos bens para uma instituição de caridade. Ela está contestando o testamento, acreditando que ele foi manipulado ao escrevê-lo.',
    },
    plaintiff: {
      en: "Contesting a will without real proof is just refusing to accept her father's own wishes.",
      fr: "Contester un testament sans véritable preuve, c'est simplement refuser d'accepter les propres volontés de son père.",
      es: 'Impugnar un testamento sin pruebas reales es simplemente negarse a aceptar los propios deseos de su padre.',
      pt: 'Contestar um testamento sem provas reais é apenas se recusar a aceitar a própria vontade do pai.',
    },
    defense: {
      en: 'Large last-minute changes to a will deserve real scrutiny, not blind acceptance.',
      fr: 'Des changements importants et tardifs dans un testament méritent un vrai examen, pas une acceptation aveugle.',
      es: 'Cambios grandes y de última hora en un testamento merecen un examen real, no una aceptación ciega.',
      pt: 'Grandes mudanças de última hora em um testamento merecem um exame real, não aceitação cega.',
    },
  },
  {
    id: 14,
    facts: {
      en: 'An employee reported his best friend for regularly embezzling money from their company. The friend was fired and his family is now struggling financially.',
      fr: "Un employé a dénoncé son meilleur ami, qui détournait régulièrement de l'argent de leur entreprise. Son ami a été licencié et sa famille est maintenant en difficulté financière.",
      es: 'Un empleado denunció a su mejor amigo por desviar dinero regularmente de su empresa. El amigo fue despedido y su familia ahora tiene dificultades económicas.',
      pt: 'Um funcionário denunciou o melhor amigo por desviar dinheiro regularmente da empresa. O amigo foi demitido e a família dele agora enfrenta dificuldades financeiras.',
    },
    plaintiff: {
      en: "He destroyed his best friend's life and family over company money that wasn't his to protect.",
      fr: "Il a détruit la vie et la famille de son meilleur ami pour de l'argent d'entreprise qu'il n'avait pas à protéger.",
      es: 'Destruyó la vida y la familia de su mejor amigo por dinero de la empresa que no le correspondía proteger.',
      pt: 'Ele destruiu a vida e a família do melhor amigo por dinheiro da empresa que não era dele para proteger.',
    },
    defense: {
      en: 'Staying silent about theft makes you complicit in it, friendship or not.',
      fr: 'Garder le silence sur un vol vous rend complice, amitié ou pas.',
      es: 'Quedarse callado ante un robo te hace cómplice, amistad o no.',
      pt: 'Ficar calado sobre um roubo torna você cúmplice, amizade ou não.',
    },
  },
  {
    id: 15,
    facts: {
      en: 'A director told employees the company was doing fine, while knowing it was near bankruptcy, hoping to buy three months to find an investor and avoid layoffs.',
      fr: "Un directeur a dit aux employés que l'entreprise allait bien, alors qu'il savait qu'elle était proche de la faillite, espérant gagner trois mois pour trouver un investisseur et éviter des licenciements.",
      es: 'Un director les dijo a los empleados que la empresa iba bien, aunque sabía que estaba cerca de la quiebra, esperando ganar tres meses para encontrar un inversor y evitar despidos.',
      pt: 'Um diretor disse aos funcionários que a empresa estava bem, embora soubesse que estava perto da falência, na esperança de ganhar três meses para encontrar um investidor e evitar demissões.',
    },
    plaintiff: {
      en: 'Employees had a right to know the truth to protect themselves while there was still time.',
      fr: 'Les employés avaient le droit de connaître la vérité pour se protéger pendant qu\'il était encore temps.',
      es: 'Los empleados tenían derecho a saber la verdad para protegerse mientras aún había tiempo.',
      pt: 'Os funcionários tinham o direito de saber a verdade para se protegerem enquanto ainda havia tempo.',
    },
    defense: {
      en: 'A premature panic could have sunk the company and the jobs he was trying to save.',
      fr: "Une panique prématurée aurait pu faire sombrer l'entreprise et les emplois qu'il essayait de sauver.",
      es: 'Un pánico prematuro podría haber hundido a la empresa y a los empleos que intentaba salvar.',
      pt: 'Um pânico prematuro poderia ter afundado a empresa e os empregos que ele tentava salvar.',
    },
  },
  {
    id: 16,
    facts: {
      en: "A woman secretly paid off her brother's debts using money meant for her own children's education. Her husband found out years later.",
      fr: "Une femme a secrètement remboursé les dettes de son frère avec l'argent destiné à l'éducation de ses propres enfants. Son mari l'a découvert des années plus tard.",
      es: 'Una mujer pagó en secreto las deudas de su hermano con el dinero destinado a la educación de sus propios hijos. Su esposo lo descubrió años después.',
      pt: 'Uma mulher pagou secretamente as dívidas do irmão com o dinheiro destinado à educação dos próprios filhos. O marido descobriu anos depois.',
    },
    plaintiff: {
      en: "She gambled her own children's future on her brother's mistakes, without even telling her husband.",
      fr: "Elle a joué l'avenir de ses propres enfants sur les erreurs de son frère, sans même en parler à son mari.",
      es: 'Apostó el futuro de sus propios hijos por los errores de su hermano, sin siquiera decírselo a su esposo.',
      pt: 'Ela apostou o futuro dos próprios filhos nos erros do irmão, sem nem avisar o marido.',
    },
    defense: {
      en: "She couldn't watch her brother collapse and did what she could without burdening the whole family with the decision.",
      fr: "Elle ne pouvait pas regarder son frère s'effondrer et a fait ce qu'elle pouvait sans imposer cette décision à toute la famille.",
      es: 'No podía ver a su hermano derrumbarse y hizo lo que pudo sin cargar a toda la familia con esa decisión.',
      pt: 'Ela não podia ver o irmão desmoronar e fez o que podia sem sobrecarregar toda a família com essa decisão.',
    },
  },
  {
    id: 17,
    facts: {
      en: "A landlord evicted a family that hadn't paid rent in eight months. He says he has his own loans to repay and they'd promised to pay many times before.",
      fr: "Un propriétaire a expulsé une famille qui n'avait pas payé son loyer depuis huit mois. Il dit avoir lui-même des emprunts à rembourser et que la famille avait promis de payer à plusieurs reprises.",
      es: 'Un propietario desalojó a una familia que no había pagado el alquiler en ocho meses. Dice que él mismo tiene préstamos que pagar y que la familia había prometido pagar muchas veces antes.',
      pt: 'Um proprietário despejou uma família que não pagava aluguel há oito meses. Ele diz ter os próprios empréstimos para pagar e que a família havia prometido pagar várias vezes antes.',
    },
    plaintiff: {
      en: 'Evicting a family that is clearly struggling, instead of working something out, is needlessly cruel.',
      fr: "Expulser une famille visiblement en difficulté, au lieu de trouver un arrangement, est inutilement cruel.",
      es: 'Desalojar a una familia que claramente está pasando dificultades, en lugar de llegar a un acuerdo, es innecesariamente cruel.',
      pt: 'Despejar uma família que claramente está em dificuldades, em vez de buscar um acordo, é desnecessariamente cruel.',
    },
    defense: {
      en: 'Eight months of unpaid rent and broken promises is more than enough patience from anyone.',
      fr: "Huit mois de loyer impayé et de promesses non tenues, c'est déjà plus que suffisant comme patience.",
      es: 'Ocho meses de alquiler impago y promesas incumplidas es más que suficiente paciencia de cualquiera.',
      pt: 'Oito meses de aluguel atrasado e promessas quebradas já é mais paciência do que qualquer um deveria ter.',
    },
  },
  {
    id: 18,
    facts: {
      en: "A man presents himself as having no resources to receive community donations, despite owning land and a car, claiming he has no liquid cash for his family's urgent needs.",
      fr: "Un homme se présente comme sans ressources pour recevoir des dons de la communauté, bien qu'il possède un terrain et une voiture, affirmant n'avoir aucun liquide pour les besoins urgents de sa famille.",
      es: 'Un hombre se presenta como alguien sin recursos para recibir donaciones de la comunidad, aunque posee un terreno y un auto, alegando que no tiene dinero en efectivo para las necesidades urgentes de su familia.',
      pt: 'Um homem se apresenta como alguém sem recursos para receber doações da comunidade, embora possua um terreno e um carro, alegando não ter dinheiro em espécie para as necessidades urgentes da família.',
    },
    plaintiff: {
      en: 'He took donations meant for people with genuinely nothing, while sitting on real assets.',
      fr: "Il a pris des dons destinés à des gens qui n'ont vraiment rien, alors qu'il possède de vrais biens.",
      es: 'Tomó donaciones destinadas a personas que realmente no tienen nada, mientras él posee bienes reales.',
      pt: 'Ele recebeu doações destinadas a pessoas que realmente não têm nada, enquanto possui bens reais.',
    },
    defense: {
      en: "Owning land you can't sell overnight doesn't put food on the table today.",
      fr: "Posséder un terrain qu'on ne peut pas vendre du jour au lendemain ne met pas de nourriture sur la table aujourd'hui.",
      es: 'Tener un terreno que no se puede vender de la noche a la mañana no pone comida en la mesa hoy.',
      pt: 'Ter um terreno que não se pode vender da noite para o dia não coloca comida na mesa hoje.',
    },
  },
  {
    id: 19,
    facts: {
      en: "An employee developed an idea that made her company millions. Her contract states all inventions made on the job belong to the company. She's demanding a share of the profits.",
      fr: "Une employée a eu une idée qui a rapporté des millions à son entreprise. Son contrat précise que toute invention réalisée dans le cadre du travail appartient à l'entreprise. Elle réclame une part des bénéfices.",
      es: 'Una empleada tuvo una idea que generó millones para su empresa. Su contrato establece que todas las invenciones hechas en el trabajo pertenecen a la empresa. Ella exige una parte de las ganancias.',
      pt: 'Uma funcionária teve uma ideia que gerou milhões para a empresa. O contrato dela diz que toda invenção feita no trabalho pertence à empresa. Ela está exigindo uma parte dos lucros.',
    },
    plaintiff: {
      en: 'She signed the contract and knew exactly what she was agreeing to.',
      fr: 'Elle a signé le contrat et savait exactement ce qu\'elle acceptait.',
      es: 'Firmó el contrato y sabía exactamente a qué se comprometía.',
      pt: 'Ela assinou o contrato e sabia exatamente com o que estava concordando.',
    },
    defense: {
      en: "A contract shouldn't let a company keep 100% of value one person's mind actually created.",
      fr: "Un contrat ne devrait pas permettre à une entreprise de garder 100 % de la valeur réellement créée par l'esprit d'une seule personne.",
      es: 'Un contrato no debería permitir que una empresa se quede con el 100% del valor que realmente creó la mente de una sola persona.',
      pt: 'Um contrato não deveria permitir que uma empresa fique com 100% do valor que a mente de uma única pessoa realmente criou.',
    },
  },
  {
    id: 20,
    facts: {
      en: "A man gave his sister a house, then asked her to leave once he got married, claiming it's legally still his even though she's lived there for ten years.",
      fr: "Un homme a offert une maison à sa sœur, puis lui a demandé de partir une fois marié, affirmant qu'elle reste légalement la sienne même si sa sœur y vit depuis dix ans.",
      es: 'Un hombre le dio una casa a su hermana, y luego le pidió que se fuera cuando se casó, alegando que sigue siendo legalmente suya aunque ella haya vivido allí diez años.',
      pt: 'Um homem deu uma casa à irmã, e depois pediu que ela saísse quando se casou, alegando que a casa ainda é legalmente dele, mesmo que a irmã more lá há dez anos.',
    },
    plaintiff: {
      en: 'A gift is a gift; taking it back after ten years is a betrayal, legal technicality or not.',
      fr: "Un cadeau est un cadeau ; le reprendre après dix ans est une trahison, détail juridique ou pas.",
      es: 'Un regalo es un regalo; recuperarlo después de diez años es una traición, tecnicismo legal o no.',
      pt: 'Um presente é um presente; tirá-lo de volta depois de dez anos é uma traição, detalhe legal ou não.',
    },
    defense: {
      en: 'It was legally always his property, and circumstances changed enough to justify taking it back.',
      fr: "C'était légalement toujours sa propriété, et les circonstances ont assez changé pour justifier de la reprendre.",
      es: 'Legalmente siempre fue de su propiedad, y las circunstancias cambiaron lo suficiente para justificar recuperarla.',
      pt: 'Legalmente, a casa sempre foi dele, e as circunstâncias mudaram o suficiente para justificar tomá-la de volta.',
    },
  },
  {
    id: 21,
    facts: {
      en: "A woman discovers her husband is still paying for his ex's housing and education, a promise he made before their marriage. He insists he never cheated.",
      fr: "Une femme découvre que son mari continue de payer le logement et les études de son ex, une promesse faite avant leur mariage. Il insiste sur le fait qu'il ne l'a jamais trompée.",
      es: 'Una mujer descubre que su esposo sigue pagando la vivienda y los estudios de su ex, una promesa hecha antes de casarse. Él insiste en que nunca la engañó.',
      pt: 'Uma mulher descobre que o marido continua pagando moradia e estudos da ex-namorada, uma promessa feita antes do casamento. Ele insiste que nunca a traiu.',
    },
    plaintiff: {
      en: "Funding an ex's life for years, hidden from your spouse, is a betrayal even without cheating.",
      fr: "Financer la vie de son ex pendant des années, en le cachant à son époux, est une trahison, même sans infidélité.",
      es: 'Financiar la vida de una ex durante años, oculto para tu pareja, es una traición aunque no haya infidelidad.',
      pt: 'Financiar a vida de uma ex por anos, escondido do cônjuge, é uma traição mesmo sem infidelidade.',
    },
    defense: {
      en: "A promise made before the marriage, kept honestly and disclosed, isn't infidelity.",
      fr: "Une promesse faite avant le mariage, tenue honnêtement et révélée, n'est pas une infidélité.",
      es: 'Una promesa hecha antes del matrimonio, cumplida honestamente y revelada, no es infidelidad.',
      pt: 'Uma promessa feita antes do casamento, cumprida com honestidade e revelada, não é infidelidade.',
    },
  },
  {
    id: 22,
    facts: {
      en: 'A man discovers his wife lied about who fathered their child. He wants to cut all ties with the child, who has called him "dad" for 15 years.',
      fr: 'Un homme découvre que sa femme a menti sur l\'identité du père biologique de leur enfant. Il veut couper tout lien avec cet enfant, qui l\'appelle "papa" depuis 15 ans.',
      es: 'Un hombre descubre que su esposa mintió sobre quién es el padre biológico de su hijo. Quiere cortar todo vínculo con el niño, que lo ha llamado "papá" durante 15 años.',
      pt: 'Um homem descobre que a esposa mentiu sobre quem é o pai biológico do filho. Ele quer cortar todo contato com a criança, que o chama de "pai" há 15 anos.',
    },
    plaintiff: {
      en: "Fifteen years of real fatherhood can't be erased by a biological fact discovered late.",
      fr: "Quinze ans de paternité réelle ne peuvent pas être effacés par un fait biologique découvert tardivement.",
      es: 'Quince años de paternidad real no se pueden borrar por un hecho biológico descubierto tarde.',
      pt: 'Quinze anos de paternidade real não podem ser apagados por um fato biológico descoberto tarde.',
    },
    defense: {
      en: 'He has the right to decide his own future after being deceived about something this fundamental.',
      fr: "Il a le droit de décider de son propre avenir après avoir été trompé sur quelque chose d'aussi fondamental.",
      es: 'Tiene el derecho de decidir su propio futuro después de haber sido engañado sobre algo tan fundamental.',
      pt: 'Ele tem o direito de decidir o próprio futuro depois de ter sido enganado sobre algo tão fundamental.',
    },
  },
  {
    id: 23,
    facts: {
      en: "A woman refuses to invite her mother-in-law to her wedding after years of humiliation. Her fiancé threatens to call off the wedding if his mother isn't invited.",
      fr: "Une femme refuse d'inviter sa future belle-mère à son mariage après des années d'humiliations. Son fiancé menace d'annuler le mariage si sa mère n'est pas invitée.",
      es: 'Una mujer se niega a invitar a su futura suegra a su boda después de años de humillaciones. Su novio amenaza con cancelar la boda si su madre no es invitada.',
      pt: 'Uma mulher se recusa a convidar a futura sogra para o casamento depois de anos de humilhações. O noivo ameaça cancelar o casamento se a mãe dele não for convidada.',
    },
    plaintiff: {
      en: 'Excluding family from a wedding over past grievances punishes everyone, not just her.',
      fr: "Exclure la famille d'un mariage pour de vieux griefs punit tout le monde, pas seulement elle.",
      es: 'Excluir a la familia de una boda por rencores pasados castiga a todos, no solo a ella.',
      pt: 'Excluir a família de um casamento por rancores antigos pune todo mundo, não só ela.',
    },
    defense: {
      en: 'No one should have to share their wedding day with someone who has hurt them for years.',
      fr: "Personne ne devrait avoir à partager son jour de mariage avec quelqu'un qui l'a blessée pendant des années.",
      es: 'Nadie debería tener que compartir el día de su boda con alguien que la ha herido durante años.',
      pt: 'Ninguém deveria ter que compartilhar o dia do próprio casamento com alguém que a magoou por anos.',
    },
  },
  {
    id: 24,
    facts: {
      en: "A man searched his sleeping girlfriend's phone and found she'd shared intimate details of their relationship with her friends. He published the conversations to defend himself.",
      fr: "Un homme a fouillé le téléphone de sa copine endormie et a découvert qu'elle avait partagé des détails intimes de leur relation avec ses amies. Il a publié les conversations pour se défendre.",
      es: 'Un hombre revisó el teléfono de su novia mientras dormía y descubrió que ella había compartido detalles íntimos de su relación con sus amigas. Publicó las conversaciones para defenderse.',
      pt: 'Um homem procurou no celular da namorada enquanto ela dormia e descobriu que ela havia compartilhado detalhes íntimos do relacionamento com as amigas. Ele publicou as conversas para se defender.',
    },
    plaintiff: {
      en: "Going through someone's phone while they sleep is already a violation, before anything else.",
      fr: 'Fouiller le téléphone de quelqu\'un pendant son sommeil est déjà une violation, avant même tout le reste.',
      es: 'Revisar el teléfono de alguien mientras duerme ya es una violación, antes de cualquier otra cosa.',
      pt: 'Procurar no celular de alguém enquanto dorme já é uma violação, antes de qualquer outra coisa.',
    },
    defense: {
      en: 'Finding out your private life was shared behind your back justifies showing the proof.',
      fr: "Découvrir que sa vie privée a été partagée dans son dos justifie de montrer la preuve.",
      es: 'Descubrir que tu vida privada fue compartida a tus espaldas justifica mostrar la prueba.',
      pt: 'Descobrir que sua vida privada foi compartilhada pelas costas justifica mostrar a prova.',
    },
  },
  {
    id: 25,
    facts: {
      en: "A woman called off her wedding hours before the ceremony, after discovering her fiancé had hidden significant debts from her.",
      fr: "Une femme a annulé son mariage quelques heures avant la cérémonie, après avoir découvert que son fiancé lui avait caché des dettes importantes.",
      es: 'Una mujer canceló su boda horas antes de la ceremonia, después de descubrir que su novio le había ocultado deudas importantes.',
      pt: 'Uma mulher cancelou o casamento horas antes da cerimônia, depois de descobrir que o noivo havia escondido dívidas importantes dela.',
    },
    plaintiff: {
      en: 'Waiting until hours before to cancel ruined a day for everyone who had already arrived.',
      fr: "Attendre les dernières heures pour annuler a gâché la journée de tous ceux qui étaient déjà arrivés.",
      es: 'Esperar hasta las últimas horas para cancelar arruinó el día de todos los que ya habían llegado.',
      pt: 'Esperar até as últimas horas para cancelar arruinou o dia de todos que já tinham chegado.',
    },
    defense: {
      en: 'Discovering a hidden financial betrayal that late still deserved an immediate stop.',
      fr: "Découvrir une trahison financière cachée, même aussi tard, méritait un arrêt immédiat.",
      es: 'Descubrir una traición financiera oculta, incluso tan tarde, merecía una parada inmediata.',
      pt: 'Descobrir uma traição financeira escondida, mesmo tão tarde, merecia uma parada imediata.',
    },
  },
  {
    id: 26,
    facts: {
      en: 'A man accepted a lucrative job abroad. His wife refused to follow, having just landed her dream job. He left anyway, despite their disagreement.',
      fr: "Un homme a accepté un poste lucratif à l'étranger. Sa femme a refusé de le suivre, venant juste d'obtenir le poste de ses rêves. Il est parti malgré leur désaccord.",
      es: 'Un hombre aceptó un trabajo lucrativo en el extranjero. Su esposa se negó a seguirlo, pues acababa de conseguir el trabajo de sus sueños. Él se fue de todos modos, a pesar del desacuerdo.',
      pt: 'Um homem aceitou um emprego lucrativo no exterior. A esposa se recusou a acompanhá-lo, pois tinha acabado de conseguir o emprego dos sonhos. Ele foi assim mesmo, apesar do desacordo.',
    },
    plaintiff: {
      en: 'He chose money over his own marriage without even trying to find a compromise.',
      fr: "Il a choisi l'argent plutôt que son propre mariage, sans même essayer de trouver un compromis.",
      es: 'Eligió el dinero antes que su propio matrimonio, sin siquiera intentar encontrar un compromiso.',
      pt: 'Ele escolheu o dinheiro em vez do próprio casamento, sem nem tentar chegar a um meio-termo.',
    },
    defense: {
      en: "Giving up a life-changing opportunity isn't something a partner should have to sacrifice either.",
      fr: "Renoncer à une opportunité qui change une vie n'est pas non plus quelque chose qu'un partenaire devrait avoir à sacrifier.",
      es: 'Renunciar a una oportunidad que cambia la vida tampoco es algo que una pareja deba sacrificar.',
      pt: 'Abandonar uma oportunidade que muda a vida também não é algo que um parceiro deveria ter de sacrificar.',
    },
  },
  {
    id: 27,
    facts: {
      en: 'A woman decided to stop working after receiving a large inheritance. Her husband, who has worked for years, demands she contribute to household expenses anyway.',
      fr: "Une femme a décidé d'arrêter de travailler après avoir reçu un gros héritage. Son mari, qui travaille depuis des années, exige qu'elle participe quand même aux dépenses du foyer.",
      es: 'Una mujer decidió dejar de trabajar después de recibir una gran herencia. Su esposo, que ha trabajado durante años, exige que ella contribuya igual a los gastos del hogar.',
      pt: 'Uma mulher decidiu parar de trabalhar depois de receber uma grande herança. O marido, que trabalha há anos, exige que ela contribua com as despesas da casa mesmo assim.',
    },
    plaintiff: {
      en: 'A shared household means shared effort, inheritance or not.',
      fr: 'Un foyer commun implique un effort commun, héritage ou pas.',
      es: 'Un hogar compartido significa un esfuerzo compartido, herencia o no.',
      pt: 'Uma casa compartilhada significa esforço compartilhado, herança ou não.',
    },
    defense: {
      en: 'Money she inherited is hers to decide how to use, including not working anymore.',
      fr: "L'argent qu'elle a hérité lui appartient pour en décider l'usage, y compris ne plus travailler.",
      es: 'El dinero que heredó es suyo para decidir cómo usarlo, incluso dejar de trabajar.',
      pt: 'O dinheiro que ela herdou é dela para decidir como usar, inclusive parar de trabalhar.',
    },
  },
  {
    id: 28,
    facts: {
      en: "A man refuses to relocate with his new wife because he wants to stay close to his child from a previous relationship. His wife feels their marriage always comes second.",
      fr: "Un homme refuse de déménager avec sa nouvelle femme parce qu'il veut rester proche de son enfant issu d'une précédente relation. Sa femme estime que leur mariage passe toujours en second.",
      es: 'Un hombre se niega a mudarse con su nueva esposa porque quiere quedarse cerca de su hijo de una relación anterior. Su esposa siente que su matrimonio siempre queda en segundo lugar.',
      pt: 'Um homem se recusa a se mudar com a nova esposa porque quer ficar perto do filho de um relacionamento anterior. A esposa sente que o casamento deles sempre fica em segundo plano.',
    },
    plaintiff: {
      en: 'A marriage needs to come first sometimes, or it slowly falls apart.',
      fr: "Un mariage doit parfois passer en premier, sinon il s'effondre lentement.",
      es: 'Un matrimonio necesita ser prioridad a veces, o se desmorona poco a poco.',
      pt: 'Um casamento precisa vir primeiro algumas vezes, ou vai se desfazendo lentamente.',
    },
    defense: {
      en: "A parent staying near his child isn't choosing against his marriage, it's keeping a promise to someone smaller and more vulnerable.",
      fr: "Un parent qui reste près de son enfant ne choisit pas contre son mariage, il tient une promesse envers quelqu'un de plus petit et de plus vulnérable.",
      es: 'Un padre que se queda cerca de su hijo no está eligiendo en contra de su matrimonio, está cumpliendo una promesa con alguien más pequeño y vulnerable.',
      pt: 'Um pai que fica perto do filho não está escolhendo contra o casamento, está cumprindo uma promessa com alguém menor e mais vulnerável.',
    },
  },
  {
    id: 29,
    facts: {
      en: 'A woman admits to her husband she never loved him romantically, but married him for the financial security and stability he offered. She now wants a divorce.',
      fr: "Une femme admet à son mari qu'elle ne l'a jamais aimé romantiquement, mais qu'elle l'a épousé pour la sécurité financière et la stabilité qu'il offrait. Elle veut maintenant divorcer.",
      es: 'Una mujer le admite a su esposo que nunca lo amó románticamente, pero que se casó con él por la seguridad financiera y la estabilidad que ofrecía. Ahora quiere el divorcio.',
      pt: 'Uma mulher admite ao marido que nunca o amou romanticamente, mas que se casou com ele pela segurança financeira e estabilidade que oferecia. Agora ela quer o divórcio.',
    },
    plaintiff: {
      en: 'Marrying someone purely for security, without telling them, is a quiet, years-long deception.',
      fr: "Épouser quelqu'un uniquement pour la sécurité, sans le lui dire, est une tromperie silencieuse qui a duré des années.",
      es: 'Casarse con alguien solo por seguridad, sin decírselo, es un engaño silencioso de años.',
      pt: 'Casar com alguém só por segurança, sem avisar, é um engano silencioso que durou anos.',
    },
    defense: {
      en: 'Being honest now, even late, is better than continuing to live a lie forever.',
      fr: "Être honnête maintenant, même tardivement, vaut mieux que de continuer à vivre un mensonge pour toujours.",
      es: 'Ser honesta ahora, aunque tarde, es mejor que seguir viviendo una mentira para siempre.',
      pt: 'Ser honesta agora, mesmo tarde, é melhor do que continuar vivendo uma mentira para sempre.',
    },
  },
  {
    id: 30,
    facts: {
      en: "Someone announced their breakup on social media and revealed private details of the relationship, after their ex had already told a version of the story they consider false.",
      fr: "Quelqu'un a annoncé sa rupture sur les réseaux sociaux et révélé des détails privés de la relation, après que son ex avait déjà raconté une version de l'histoire jugée fausse.",
      es: 'Alguien anunció su ruptura en redes sociales y reveló detalles privados de la relación, después de que su ex ya había contado una versión de la historia que considera falsa.',
      pt: 'Alguém anunciou o término nas redes sociais e revelou detalhes privados do relacionamento, depois que o ex já havia contado uma versão da história considerada falsa.',
    },
    plaintiff: {
      en: "Private relationship details don't belong online no matter who spoke first.",
      fr: "Les détails privés d'une relation n'ont pas leur place en ligne, peu importe qui a parlé le premier.",
      es: 'Los detalles privados de una relación no deberían estar en línea, sin importar quién habló primero.',
      pt: 'Detalhes privados de um relacionamento não deveriam estar online, não importa quem falou primeiro.',
    },
    defense: {
      en: "Correcting a public lie about yourself with the truth isn't the same as starting it.",
      fr: "Corriger un mensonge public sur soi-même avec la vérité, ce n'est pas pareil que de le lancer.",
      es: 'Corregir una mentira pública sobre uno mismo con la verdad no es lo mismo que empezarla.',
      pt: 'Corrigir uma mentira pública sobre si mesmo com a verdade não é o mesmo que começá-la.',
    },
  },
  {
    id: 31,
    facts: {
      en: "An employee stole a large sum from his company to pay for his child's emergency surgery. He paid it all back six months later. The company is pressing charges anyway.",
      fr: "Un employé a volé une grosse somme à son entreprise pour payer l'opération d'urgence de son enfant. Il a tout remboursé six mois plus tard. L'entreprise porte plainte quand même.",
      es: 'Un empleado robó una gran suma de dinero a su empresa para pagar la cirugía de emergencia de su hijo. Lo devolvió todo seis meses después. La empresa presenta cargos de todos modos.',
      pt: 'Um funcionário roubou uma grande quantia da empresa para pagar a cirurgia de emergência do filho. Ele devolveu tudo seis meses depois. A empresa está processando mesmo assim.',
    },
    plaintiff: {
      en: "Theft is theft; paying it back later does not erase the crime or the risk he took with other people's money.",
      fr: "Un vol est un vol ; le rembourser plus tard n'efface pas le crime ni le risque pris avec l'argent des autres.",
      es: 'Un robo es un robo; devolverlo después no borra el delito ni el riesgo que tomó con el dinero de otros.',
      pt: 'Roubo é roubo; devolver depois não apaga o crime nem o risco que ele correu com o dinheiro de outras pessoas.',
    },
    defense: {
      en: "He saved his child's life and made the company whole again; prosecuting him now serves no one.",
      fr: "Il a sauvé la vie de son enfant et a entièrement remboursé l'entreprise ; le poursuivre maintenant ne sert à personne.",
      es: 'Salvó la vida de su hijo y le devolvió todo a la empresa; procesarlo ahora no le sirve a nadie.',
      pt: 'Ele salvou a vida do filho e devolveu tudo à empresa; processá-lo agora não serve a ninguém.',
    },
  },
  {
    id: 32,
    facts: {
      en: 'A witness to an accident refuses to testify because the person responsible is a close friend who has helped him financially for years. The victim is demanding justice.',
      fr: "Un témoin d'un accident refuse de témoigner parce que le responsable est un ami proche qui l'a aidé financièrement pendant des années. La victime réclame justice.",
      es: 'Un testigo de un accidente se niega a testificar porque el responsable es un amigo cercano que lo ha ayudado económicamente durante años. La víctima exige justicia.',
      pt: 'Uma testemunha de um acidente se recusa a depor porque o responsável é um amigo próximo que o ajudou financeiramente por anos. A vítima está exigindo justiça.',
    },
    plaintiff: {
      en: 'Refusing to testify out of personal debt denies a real victim the justice they deserve.',
      fr: "Refuser de témoigner par dette personnelle prive une vraie victime de la justice qu'elle mérite.",
      es: 'Negarse a testificar por una deuda personal le niega a una víctima real la justicia que merece.',
      pt: 'Recusar-se a depor por uma dívida pessoal nega a uma vítima real a justiça que ela merece.',
    },
    defense: {
      en: 'No one should be forced to destroy someone who has supported them for years.',
      fr: "Personne ne devrait être forcé de détruire quelqu'un qui l'a soutenu pendant des années.",
      es: 'Nadie debería ser forzado a destruir a alguien que lo ha apoyado durante años.',
      pt: 'Ninguém deveria ser forçado a destruir alguém que o apoiou por anos.',
    },
  },
  {
    id: 33,
    facts: {
      en: 'An employee filmed her supervisor humiliating a coworker and posted the video. The supervisor was fired, but the filmed coworker says he never consented to being recorded.',
      fr: "Une employée a filmé son supérieur en train d'humilier un collègue et a publié la vidéo. Le supérieur a été licencié, mais le collègue filmé affirme n'avoir jamais consenti à être enregistré.",
      es: 'Una empleada filmó a su jefe humillando a un compañero y publicó el video. El jefe fue despedido, pero el compañero filmado dice que nunca dio su consentimiento para ser grabado.',
      pt: 'Uma funcionária filmou o chefe humilhando um colega e publicou o vídeo. O chefe foi demitido, mas o colega filmado diz que nunca consentiu em ser gravado.',
    },
    plaintiff: {
      en: "Exposing someone's cruelty doesn't erase the fact that a bystander's consent was never asked.",
      fr: "Dénoncer la cruauté de quelqu'un n'efface pas le fait que le consentement du témoin n'a jamais été demandé.",
      es: 'Exponer la crueldad de alguien no borra el hecho de que nunca se pidió el consentimiento del testigo.',
      pt: 'Expor a crueldade de alguém não apaga o fato de que o consentimento de quem foi filmado nunca foi pedido.',
    },
    defense: {
      en: 'Documenting real abuse at work matters more than asking permission from an unwilling victim.',
      fr: "Documenter un véritable abus au travail compte plus que demander la permission à une victime réticente.",
      es: 'Documentar un abuso real en el trabajo importa más que pedir permiso a una víctima reticente.',
      pt: 'Documentar um abuso real no trabalho importa mais do que pedir permissão a uma vítima reticente.',
    },
  },
  {
    id: 34,
    facts: {
      en: "A driver was convicted for a serious offense he didn't commit intentionally. He believes the sentence is disproportionate and that the justice system ignored the circumstances.",
      fr: "Un conducteur a été condamné pour une infraction grave qu'il n'a pas commise intentionnellement. Il estime que la peine est disproportionnée et que le système judiciaire a ignoré les circonstances.",
      es: 'Un conductor fue condenado por una infracción grave que no cometió intencionalmente. Cree que la condena es desproporcionada y que el sistema judicial ignoró las circunstancias.',
      pt: 'Um motorista foi condenado por uma infração grave que não cometeu intencionalmente. Ele acredita que a pena é desproporcional e que o sistema judicial ignorou as circunstâncias.',
    },
    plaintiff: {
      en: 'The law has to apply the same way regardless of intent, or it means nothing.',
      fr: "La loi doit s'appliquer de la même façon, peu importe l'intention, sinon elle ne veut rien dire.",
      es: 'La ley debe aplicarse igual sin importar la intención, o no significa nada.',
      pt: 'A lei precisa se aplicar da mesma forma, independentemente da intenção, ou ela não significa nada.',
    },
    defense: {
      en: "A sentence that ignores real circumstances isn't justice, it's just punishment for its own sake.",
      fr: "Une peine qui ignore les circonstances réelles n'est pas de la justice, ce n'est qu'une punition pour elle-même.",
      es: 'Una condena que ignora las circunstancias reales no es justicia, es solo un castigo por sí mismo.',
      pt: 'Uma pena que ignora as circunstâncias reais não é justiça, é apenas punição pela punição.',
    },
  },
  {
    id: 35,
    facts: {
      en: "A mayor awarded a public contract to his brother's company, which offered the best price and the best guarantees. He never disclosed their family relationship.",
      fr: "Un maire a attribué un marché public à l'entreprise de son frère, qui proposait le meilleur prix et les meilleures garanties. Il n'a jamais révélé leur lien familial.",
      es: 'Un alcalde otorgó un contrato público a la empresa de su hermano, que ofrecía el mejor precio y las mejores garantías. Nunca reveló su relación familiar.',
      pt: 'Um prefeito concedeu um contrato público à empresa do irmão, que oferecia o melhor preço e as melhores garantias. Ele nunca revelou o parentesco.',
    },
    plaintiff: {
      en: 'Hiding a family tie on a public contract is corruption, whether or not the price was fair.',
      fr: "Cacher un lien familial sur un marché public, c'est de la corruption, que le prix ait été juste ou non.",
      es: 'Ocultar un vínculo familiar en un contrato público es corrupción, sin importar si el precio era justo.',
      pt: 'Esconder um laço familiar em um contrato público é corrupção, seja o preço justo ou não.',
    },
    defense: {
      en: 'The best offer won on its own merits; the relationship never had to matter if nothing else changed.',
      fr: "La meilleure offre a gagné sur ses propres mérites ; le lien familial n'avait pas à compter si rien d'autre n'a changé.",
      es: 'La mejor oferta ganó por sus propios méritos; el parentesco no tenía por qué importar si nada más cambió.',
      pt: 'A melhor oferta venceu por seus próprios méritos; o parentesco não precisava importar se nada mais mudou.',
    },
  },
  {
    id: 36,
    facts: {
      en: 'A doctor refused to treat a patient who had threatened and insulted him during a previous visit. The patient insists the doctor should be required to treat him regardless.',
      fr: "Un médecin a refusé de soigner un patient qui l'avait menacé et insulté lors d'une précédente visite. Le patient insiste pour que le médecin soit obligé de le soigner quand même.",
      es: 'Un médico se negó a atender a un paciente que lo había amenazado e insultado en una visita anterior. El paciente insiste en que el médico debería estar obligado a atenderlo de todos modos.',
      pt: 'Um médico se recusou a atender um paciente que o havia ameaçado e insultado em uma visita anterior. O paciente insiste que o médico deveria ser obrigado a atendê-lo mesmo assim.',
    },
    plaintiff: {
      en: "A doctor's duty to treat patients shouldn't depend on being liked or spoken to politely.",
      fr: "Le devoir d'un médecin de soigner ses patients ne devrait pas dépendre d'être apprécié ou traité poliment.",
      es: 'El deber de un médico de atender pacientes no debería depender de que le caigan bien o le hablen con cortesía.',
      pt: 'O dever de um médico de atender pacientes não deveria depender de ser querido ou tratado com educação.',
    },
    defense: {
      en: 'No one should be forced to put themselves back in a room with someone who threatened them.',
      fr: "Personne ne devrait être forcé de se retrouver dans une pièce avec quelqu'un qui l'a menacé.",
      es: 'Nadie debería ser obligado a volver a estar en una habitación con alguien que lo amenazó.',
      pt: 'Ninguém deveria ser forçado a ficar numa sala com alguém que o ameaçou.',
    },
  },
  {
    id: 37,
    facts: {
      en: "A shopkeeper caught someone who had been regularly stealing from him and held them until the authorities arrived, despite the person's protests.",
      fr: "Un commerçant a surpris une personne qui le volait régulièrement et l'a retenue jusqu'à l'arrivée des autorités, malgré ses protestations.",
      es: 'Un comerciante atrapó a alguien que le robaba con frecuencia y lo retuvo hasta que llegaron las autoridades, a pesar de sus protestas.',
      pt: 'Um comerciante flagrou alguém que o roubava com frequência e o manteve detido até a chegada das autoridades, apesar dos protestos da pessoa.',
    },
    plaintiff: {
      en: 'Detaining someone yourself, instead of just calling the police, crosses a line no civilian should cross.',
      fr: "Retenir quelqu'un soi-même, au lieu d'appeler simplement la police, franchit une ligne qu'aucun civil ne devrait franchir.",
      es: 'Retener a alguien uno mismo, en lugar de simplemente llamar a la policía, cruza una línea que ningún civil debería cruzar.',
      pt: 'Prender alguém por conta própria, em vez de simplesmente chamar a polícia, cruza uma linha que nenhum civil deveria cruzar.',
    },
    defense: {
      en: "Letting a repeat thief walk away yet again, with no one else stepping in, isn't a real option either.",
      fr: "Laisser un voleur récidiviste repartir encore une fois, sans que personne d'autre n'intervienne, n'est pas vraiment une option non plus.",
      es: 'Dejar que un ladrón reincidente se vaya otra vez, sin que nadie más intervenga, tampoco es una opción real.',
      pt: 'Deixar um ladrão reincidente ir embora mais uma vez, sem que ninguém mais intervenha, também não é uma opção real.',
    },
  },
  {
    id: 38,
    facts: {
      en: 'An employee anonymously reported a coworker for inappropriate behavior. The investigation found no conclusive proof. The coworker was suspended for weeks and lost a promotion.',
      fr: "Un employé a dénoncé anonymement un collègue pour comportement inapproprié. L'enquête n'a trouvé aucune preuve concluante. Le collègue a été suspendu pendant plusieurs semaines et a perdu une promotion.",
      es: 'Un empleado denunció anónimamente a un compañero por comportamiento inapropiado. La investigación no encontró pruebas concluyentes. El compañero fue suspendido durante semanas y perdió un ascenso.',
      pt: 'Um funcionário denunciou anonimamente um colega por comportamento inadequado. A investigação não encontrou provas conclusivas. O colega foi suspenso por semanas e perdeu uma promoção.',
    },
    plaintiff: {
      en: 'An anonymous accusation with no real proof ruined a career based on nothing but suspicion.',
      fr: "Une accusation anonyme sans preuve réelle a ruiné une carrière sur la seule base d'un soupçon.",
      es: 'Una acusación anónima sin pruebas reales arruinó una carrera basada en nada más que sospechas.',
      pt: 'Uma acusação anônima sem provas reais arruinou uma carreira baseada apenas em suspeita.',
    },
    defense: {
      en: 'Victims rarely have hard proof, and staying silent lets bad behavior keep happening unchecked.',
      fr: "Les victimes ont rarement des preuves solides, et le silence laisse les mauvais comportements continuer sans contrôle.",
      es: 'Las víctimas rara vez tienen pruebas contundentes, y quedarse callado permite que el mal comportamiento siga sin control.',
      pt: 'Vítimas raramente têm provas sólidas, e ficar calado deixa o mau comportamento continuar sem controle.',
    },
  },
  {
    id: 39,
    facts: {
      en: "Someone convicted of a non-violent offense was offered a reduced sentence in exchange for a rehabilitation program. They refused, calling the program's conditions humiliating, and asked for a standard sentence instead.",
      fr: "Une personne condamnée pour un délit non violent a reçu une peine réduite en échange d'un programme de réinsertion. Elle a refusé, jugeant les conditions du programme humiliantes, et a demandé une peine classique à la place.",
      es: 'Una persona condenada por un delito no violento recibió una oferta de reducir la condena a cambio de un programa de rehabilitación. La rechazó, calificando las condiciones del programa de humillantes, y pidió una condena estándar en su lugar.',
      pt: 'Uma pessoa condenada por um crime não violento recebeu a oferta de uma pena reduzida em troca de um programa de reabilitação. Ela recusou, chamando as condições do programa de humilhantes, e pediu uma pena padrão em vez disso.',
    },
    plaintiff: {
      en: 'Refusing a program designed to help, out of pride, wastes a real chance to do better.',
      fr: "Refuser par orgueil un programme conçu pour aider gaspille une vraie chance de faire mieux.",
      es: 'Rechazar por orgullo un programa diseñado para ayudar desperdicia una oportunidad real de mejorar.',
      pt: 'Recusar por orgulho um programa feito para ajudar desperdiça uma chance real de melhorar.',
    },
    defense: {
      en: 'No one should be forced to accept humiliating conditions just to get a lighter sentence.',
      fr: "Personne ne devrait être forcé d'accepter des conditions humiliantes juste pour obtenir une peine plus légère.",
      es: 'Nadie debería ser obligado a aceptar condiciones humillantes solo para obtener una condena más leve.',
      pt: 'Ninguém deveria ser forçado a aceitar condições humilhantes só para obter uma pena mais leve.',
    },
  },
  {
    id: 40,
    facts: {
      en: 'A judge discovered the defendant in his case was a childhood friend. He decided not to recuse himself, believing he could stay impartial. Both parties only learned of the relationship after the verdict.',
      fr: "Un juge a découvert que le prévenu de son affaire était un ami d'enfance. Il a décidé de ne pas se récuser, estimant pouvoir rester impartial. Les deux parties n'ont appris ce lien qu'après le verdict.",
      es: 'Un juez descubrió que el acusado de su caso era un amigo de infancia. Decidió no recusarse, creyendo que podía mantenerse imparcial. Ambas partes solo se enteraron del vínculo después del veredicto.',
      pt: 'Um juiz descobriu que o réu do caso era um amigo de infância. Ele decidiu não se afastar, acreditando que conseguiria se manter imparcial. As duas partes só souberam da relação depois do veredito.',
    },
    plaintiff: {
      en: 'Hiding a personal relationship from both parties undermines the entire trial, impartial or not.',
      fr: "Cacher une relation personnelle aux deux parties sape tout le procès, impartial ou pas.",
      es: 'Ocultar una relación personal a ambas partes socava todo el juicio, imparcial o no.',
      pt: 'Esconder um relacionamento pessoal das duas partes compromete todo o julgamento, imparcial ou não.',
    },
    defense: {
      en: "A judge who genuinely stays fair shouldn't have to step aside over a connection that changed nothing.",
      fr: "Un juge qui reste réellement impartial ne devrait pas avoir à se retirer pour un lien qui n'a rien changé.",
      es: 'Un juez que realmente se mantiene justo no debería tener que apartarse por una relación que no cambió nada.',
      pt: 'Um juiz que realmente se mantém imparcial não deveria precisar se afastar por uma relação que não mudou nada.',
    },
  },
  {
    id: 41,
    facts: {
      en: 'A company discovered an employee was using AI to generate fraudulent documents, after the system automatically flagged the activity to management. The employee accuses the company of excessive surveillance.',
      fr: "Une entreprise a découvert qu'un employé utilisait une IA pour générer des documents frauduleux, après que le système a automatiquement signalé l'activité à la direction. L'employé accuse l'entreprise de surveillance excessive.",
      es: 'Una empresa descubrió que un empleado usaba una IA para generar documentos fraudulentos, después de que el sistema alertara automáticamente a la dirección. El empleado acusa a la empresa de vigilancia excesiva.',
      pt: 'Uma empresa descobriu que um funcionário usava IA para gerar documentos fraudulentos, depois que o sistema alertou automaticamente a direção. O funcionário acusa a empresa de vigilância excessiva.',
    },
    plaintiff: {
      en: 'Monitoring tools that silently report on employees cross a real privacy line, fraud or not.',
      fr: "Des outils de surveillance qui signalent silencieusement les employés franchissent une vraie limite en matière de vie privée, fraude ou pas.",
      es: 'Las herramientas de monitoreo que reportan silenciosamente a los empleados cruzan una línea real de privacidad, fraude o no.',
      pt: 'Ferramentas de monitoramento que denunciam silenciosamente funcionários cruzam uma linha real de privacidade, fraude ou não.',
    },
    defense: {
      en: 'A company has every right to catch fraud happening on its own systems, by whatever means it has.',
      fr: "Une entreprise a tout à fait le droit de détecter une fraude sur ses propres systèmes, par les moyens dont elle dispose.",
      es: 'Una empresa tiene todo el derecho de detectar fraude en sus propios sistemas, por cualquier medio que tenga.',
      pt: 'Uma empresa tem todo o direito de flagrar fraude em seus próprios sistemas, por qualquer meio que tenha.',
    },
  },
  {
    id: 42,
    facts: {
      en: 'An influencer promoted a legal, harmless product he never actually used, earning millions from the ad. When exposed, he says his job is advertising, not being honest about his preferences.',
      fr: "Un influenceur a fait la promotion d'un produit légal et inoffensif qu'il n'a jamais réellement utilisé, gagnant des millions grâce à cette pub. Une fois exposé, il dit que son travail est de faire de la publicité, pas d'être honnête sur ses préférences.",
      es: 'Un influencer promocionó un producto legal e inofensivo que nunca usó realmente, ganando millones con el anuncio. Al ser expuesto, dice que su trabajo es publicitar, no ser honesto sobre sus preferencias.',
      pt: 'Um influenciador promoveu um produto legal e inofensivo que nunca usou de fato, ganhando milhões com o anúncio. Quando exposto, ele diz que seu trabalho é fazer publicidade, não ser honesto sobre suas preferências.',
    },
    plaintiff: {
      en: 'Lying to millions of followers about using a product is still lying, legal or not.',
      fr: "Mentir à des millions de followers sur l'utilisation d'un produit reste un mensonge, légal ou pas.",
      es: 'Mentirle a millones de seguidores sobre usar un producto sigue siendo mentir, legal o no.',
      pt: 'Mentir para milhões de seguidores sobre usar um produto ainda é mentir, legal ou não.',
    },
    defense: {
      en: 'Paid promotion has never been a personal endorsement, and everyone watching knows the game.',
      fr: "La promotion rémunérée n'a jamais été une recommandation personnelle, et tout le monde connaît les règles du jeu.",
      es: 'La promoción pagada nunca ha sido un respaldo personal, y todos los que miran conocen el juego.',
      pt: 'Publicidade paga nunca foi um endosso pessoal, e todo mundo que assiste conhece o jogo.',
    },
  },
  {
    id: 43,
    facts: {
      en: "Someone shared their streaming account with 20 family members, against the platform's rules. The platform blocked the account, and they launched a campaign calling the company out.",
      fr: "Quelqu'un a partagé son compte de streaming avec 20 membres de sa famille, contrairement aux règles de la plateforme. La plateforme a bloqué le compte, et la personne a lancé une campagne pour dénoncer l'entreprise.",
      es: 'Alguien compartió su cuenta de streaming con 20 miembros de su familia, en contra de las reglas de la plataforma. La plataforma bloqueó la cuenta, y la persona lanzó una campaña para denunciar a la empresa.',
      pt: 'Alguém compartilhou a conta de streaming com 20 membros da família, contra as regras da plataforma. A plataforma bloqueou a conta, e a pessoa lançou uma campanha para denunciar a empresa.',
    },
    plaintiff: {
      en: 'Breaking a rule you agreed to and then blaming the company for enforcing it is backwards.',
      fr: "Enfreindre une règle qu'on a acceptée puis blâmer l'entreprise de la faire respecter, c'est à l'envers.",
      es: 'Romper una regla que aceptaste y luego culpar a la empresa por hacerla cumplir es al revés.',
      pt: 'Quebrar uma regra que você aceitou e depois culpar a empresa por aplicá-la é o inverso do certo.',
    },
    defense: {
      en: 'A platform account meant for "family" should not be defined so narrowly that it excludes most of the family.',
      fr: 'Un compte de plateforme destiné à la "famille" ne devrait pas être défini de façon si restrictive qu\'il exclue la majeure partie de la famille.',
      es: 'Una cuenta de plataforma pensada para la "familia" no debería definirse tan estrictamente que excluya a la mayor parte de la familia.',
      pt: 'Uma conta de plataforma pensada para a "família" não deveria ser definida de forma tão restrita que exclua a maior parte da família.',
    },
  },
  {
    id: 44,
    facts: {
      en: "A creator used AI tools to replicate a popular artist's style, claiming a style belongs to no one. The original artist is demanding the creations be taken down.",
      fr: "Un créateur a utilisé des outils d'IA pour reproduire le style d'un artiste populaire, affirmant qu'un style n'appartient à personne. L'artiste original réclame le retrait des créations.",
      es: 'Un creador usó herramientas de IA para replicar el estilo de un artista popular, alegando que un estilo no le pertenece a nadie. El artista original exige que se eliminen las creaciones.',
      pt: 'Um criador usou ferramentas de IA para replicar o estilo de um artista popular, alegando que um estilo não pertence a ninguém. O artista original exige que as criações sejam removidas.',
    },
    plaintiff: {
      en: "Copying someone's unmistakable style with AI tools is still copying, tool or not.",
      fr: "Copier le style reconnaissable de quelqu'un avec des outils d'IA reste une copie, outil ou pas.",
      es: 'Copiar el estilo inconfundible de alguien con herramientas de IA sigue siendo copiar, herramienta o no.',
      pt: 'Copiar o estilo inconfundível de alguém com ferramentas de IA ainda é cópia, ferramenta ou não.',
    },
    defense: {
      en: 'A style is not owned by anyone; only exact copies should ever be taken down.',
      fr: "Un style n'appartient à personne ; seules les copies exactes devraient être retirées.",
      es: 'Un estilo no le pertenece a nadie; solo las copias exactas deberían eliminarse.',
      pt: 'Um estilo não pertence a ninguém; apenas cópias exatas deveriam ser removidas.',
    },
  },
  {
    id: 45,
    facts: {
      en: 'A platform automatically surfaced memories and photos of someone who had died. Their family discovered private images they had never wanted made public.',
      fr: "Une plateforme a fait resurgir automatiquement des souvenirs et des photos d'une personne décédée. Sa famille a découvert des images privées qu'elle n'avait jamais voulu rendre publiques.",
      es: 'Una plataforma mostró automáticamente recuerdos y fotos de alguien que había fallecido. Su familia descubrió imágenes privadas que nunca quisieron hacer públicas.',
      pt: 'Uma plataforma exibiu automaticamente memórias e fotos de alguém que havia falecido. A família descobriu imagens privadas que nunca quis tornar públicas.',
    },
    plaintiff: {
      en: "An algorithm with no judgment shouldn't be allowed to expose someone's private life after death.",
      fr: "Un algorithme sans discernement ne devrait pas pouvoir exposer la vie privée de quelqu'un après sa mort.",
      es: 'Un algoritmo sin criterio no debería poder exponer la vida privada de alguien después de su muerte.',
      pt: 'Um algoritmo sem discernimento não deveria poder expor a vida privada de alguém depois da morte.',
    },
    defense: {
      en: 'The platform never intended harm; the photos were already stored there by the person themselves.',
      fr: "La plateforme n'a jamais eu l'intention de nuire ; les photos y avaient déjà été stockées par la personne elle-même.",
      es: 'La plataforma nunca tuvo la intención de hacer daño; las fotos ya estaban almacenadas ahí por la propia persona.',
      pt: 'A plataforma nunca teve a intenção de causar dano; as fotos já estavam armazenadas ali pela própria pessoa.',
    },
  },
  {
    id: 46,
    facts: {
      en: "Someone sold their gaming account, representing years of work, to a buyer. The publisher blocked the account because the sale violated its rules, and the buyer is demanding their money back.",
      fr: "Quelqu'un a vendu son compte de jeu, représentant des années de travail, à un acheteur. L'éditeur a bloqué le compte parce que la vente violait ses règles, et l'acheteur réclame son argent.",
      es: 'Alguien vendió su cuenta de videojuego, que representaba años de trabajo, a un comprador. El editor bloqueó la cuenta porque la venta violaba sus reglas, y el comprador exige que le devuelvan el dinero.',
      pt: 'Alguém vendeu a conta de um jogo, representando anos de trabalho, para um comprador. A produtora bloqueou a conta porque a venda violava as regras, e o comprador está exigindo o dinheiro de volta.',
    },
    plaintiff: {
      en: "Selling something you knew you weren't allowed to sell doesn't entitle you to keep the money anyway.",
      fr: "Vendre quelque chose qu'on savait interdit de vendre ne donne pas le droit de garder l'argent malgré tout.",
      es: 'Vender algo que sabías que no estaba permitido vender no te da derecho a quedarte con el dinero igual.',
      pt: 'Vender algo que você sabia não ser permitido vender não dá o direito de ficar com o dinheiro mesmo assim.',
    },
    defense: {
      en: 'Years of real effort and progress have real value, rules or not, and the buyer deserves something for their money.',
      fr: "Des années d'efforts et de progrès réels ont une vraie valeur, règles ou pas, et l'acheteur mérite quelque chose pour son argent.",
      es: 'Años de esfuerzo y progreso real tienen un valor real, reglas o no, y el comprador merece algo por su dinero.',
      pt: 'Anos de esforço e progresso reais têm valor real, regras ou não, e o comprador merece algo pelo dinheiro dele.',
    },
  },
  {
    id: 47,
    facts: {
      en: 'Someone posted an accusation against a stranger online that went viral. Days later, they realized they had the wrong person and deleted the post without apologizing.',
      fr: "Quelqu'un a publié en ligne une accusation contre un inconnu, devenue virale. Quelques jours plus tard, cette personne a réalisé qu'elle s'était trompée de cible et a supprimé le message sans présenter d'excuses.",
      es: 'Alguien publicó en línea una acusación contra un desconocido que se volvió viral. Días después, se dio cuenta de que era la persona equivocada y eliminó la publicación sin disculparse.',
      pt: 'Alguém publicou online uma acusação contra um estranho que se tornou viral. Dias depois, percebeu que havia errado a pessoa e apagou a postagem sem se desculpar.',
    },
    plaintiff: {
      en: 'Deleting a viral accusation without ever apologizing leaves a reputation damaged with no attempt to repair it.',
      fr: "Supprimer une accusation virale sans jamais s'excuser laisse une réputation endommagée sans aucune tentative de réparation.",
      es: 'Eliminar una acusación viral sin disculparse nunca deja una reputación dañada sin ningún intento de repararla.',
      pt: 'Apagar uma acusação viral sem nunca se desculpar deixa uma reputação danificada sem nenhuma tentativa de reparo.',
    },
    defense: {
      en: 'Removing the false post as soon as the mistake was found was already the right, immediate thing to do.',
      fr: "Retirer le message faux dès que l'erreur a été découverte était déjà le bon geste immédiat à faire.",
      es: 'Eliminar la publicación falsa en cuanto se descubrió el error ya fue lo correcto e inmediato que hacer.',
      pt: 'Remover a postagem falsa assim que o erro foi descoberto já foi a atitude correta e imediata a tomar.',
    },
  },
  {
    id: 48,
    facts: {
      en: "A company monitors employees' digital activity during work hours and discovers one employee spends part of her time on personal matters. She calls it invasive surveillance.",
      fr: "Une entreprise surveille l'activité numérique de ses employés pendant les heures de travail et découvre qu'une employée passe une partie de son temps à des affaires personnelles. Elle qualifie cela de surveillance abusive.",
      es: 'Una empresa monitorea la actividad digital de sus empleados durante las horas de trabajo y descubre que una empleada pasa parte de su tiempo en asuntos personales. Ella lo llama vigilancia invasiva.',
      pt: 'Uma empresa monitora a atividade digital dos funcionários durante o horário de trabalho e descobre que uma funcionária passa parte do tempo em assuntos pessoais. Ela chama isso de vigilância invasiva.',
    },
    plaintiff: {
      en: 'Monitoring every click an employee makes during work hours crosses into invasive surveillance.',
      fr: "Surveiller chaque clic d'un employé pendant ses heures de travail relève bien de la surveillance abusive.",
      es: 'Monitorear cada clic de un empleado durante sus horas de trabajo entra en el terreno de la vigilancia invasiva.',
      pt: 'Monitorar cada clique de um funcionário durante o horário de trabalho entra no território da vigilância invasiva.',
    },
    defense: {
      en: "A company paying for someone's time has a right to know whether that time is actually being spent working.",
      fr: "Une entreprise qui paie le temps de quelqu'un a le droit de savoir si ce temps est réellement consacré au travail.",
      es: 'Una empresa que paga por el tiempo de alguien tiene derecho a saber si ese tiempo realmente se dedica a trabajar.',
      pt: 'Uma empresa que paga pelo tempo de alguém tem o direito de saber se esse tempo está sendo realmente usado para trabalhar.',
    },
  },
  {
    id: 49,
    facts: {
      en: 'A local election candidate distributed financial aid to poor families weeks before the vote, insisting it was meant to support them and that he never asked for votes in return.',
      fr: "Un candidat à une élection locale a distribué des aides financières à des familles pauvres quelques semaines avant le vote, insistant sur le fait qu'elles visaient à les soutenir et qu'il n'a jamais demandé de votes en retour.",
      es: 'Un candidato a una elección local distribuyó ayudas económicas a familias pobres semanas antes de la votación, insistiendo en que era para apoyarlas y que nunca pidió votos a cambio.',
      pt: 'Um candidato a uma eleição local distribuiu ajuda financeira a famílias pobres semanas antes da votação, insistindo que era para apoiá-las e que nunca pediu votos em troca.',
    },
    plaintiff: {
      en: 'Handing out money to poor families right before an election is buying votes, whatever he claims.',
      fr: "Distribuer de l'argent à des familles pauvres juste avant une élection, c'est acheter des votes, quoi qu'il en dise.",
      es: 'Repartir dinero a familias pobres justo antes de una elección es comprar votos, diga lo que diga él.',
      pt: 'Distribuir dinheiro a famílias pobres bem antes de uma eleição é comprar votos, diga ele o que disser.',
    },
    defense: {
      en: "Helping people who genuinely need it shouldn't be illegal just because an election happens to be near.",
      fr: "Aider des gens qui en ont vraiment besoin ne devrait pas être illégal simplement parce qu'une élection approche.",
      es: 'Ayudar a personas que realmente lo necesitan no debería ser ilegal solo porque hay una elección cerca.',
      pt: 'Ajudar pessoas que realmente precisam não deveria ser ilegal só porque uma eleição está próxima.',
    },
  },
  {
    id: 50,
    facts: {
      en: "Someone refuses to forgive a close relative who apologized after a serious betrayal. The relative believes the refusal is unfair, since they say they've changed.",
      fr: "Quelqu'un refuse de pardonner à un proche qui s'est excusé après une trahison grave. Le proche estime que ce refus est injuste, affirmant avoir changé.",
      es: 'Alguien se niega a perdonar a un familiar cercano que se disculpó tras una traición grave. El familiar cree que la negativa es injusta, ya que dice haber cambiado.',
      pt: 'Alguém se recusa a perdoar um familiar próximo que se desculpou depois de uma traição grave. O familiar acredita que a recusa é injusta, pois diz ter mudado.',
    },
    plaintiff: {
      en: 'Refusing forgiveness after a genuine apology and real change only punishes both people forever.',
      fr: "Refuser le pardon après des excuses sincères et un vrai changement ne fait que punir les deux personnes pour toujours.",
      es: 'Negarse a perdonar después de una disculpa sincera y un cambio real solo castiga a ambas personas para siempre.',
      pt: 'Recusar o perdão depois de um pedido de desculpas sincero e uma mudança real só pune as duas pessoas para sempre.',
    },
    defense: {
      en: "Forgiveness isn't owed just because someone apologizes; healing happens on the hurt person's own timeline.",
      fr: "Le pardon n'est pas dû simplement parce que quelqu'un s'excuse ; la guérison suit le rythme de la personne blessée.",
      es: 'El perdón no se debe solo porque alguien se disculpe; la sanación sigue el propio ritmo de la persona herida.',
      pt: 'O perdão não é devido só porque alguém se desculpa; a cura segue o ritmo de quem foi ferido.',
    },
  },
  {
    id: 51,
    facts: {
      en: "A child needed an emergency heart transplant, and doctors said an experimental procedure using a woman's healthy dog was the only option in time. She refused to let her dog be used.",
      fr: "Un enfant avait besoin d'une greffe de cœur en urgence, et les médecins ont dit qu'une procédure expérimentale utilisant le chien en bonne santé d'une femme était la seule option possible à temps. Elle a refusé que son chien soit utilisé.",
      es: 'Un niño necesitaba un trasplante de corazón de emergencia, y los médicos dijeron que un procedimiento experimental usando el perro sano de una mujer era la única opción posible a tiempo. Ella se negó a que usaran a su perro.',
      pt: 'Uma criança precisava de um transplante de coração de emergência, e os médicos disseram que um procedimento experimental usando o cachorro saudável de uma mulher era a única opção possível a tempo. Ela se recusou a deixar o cachorro ser usado.',
    },
    plaintiff: {
      en: "She let a child's life hang in the balance to protect a pet, when a real option existed.",
      fr: "Elle a laissé la vie d'un enfant en suspens pour protéger un animal de compagnie, alors qu'une vraie option existait.",
      es: 'Dejó la vida de un niño en juego para proteger a una mascota, cuando existía una opción real.',
      pt: 'Ela deixou a vida de uma criança em jogo para proteger um animal de estimação, quando havia uma opção real.',
    },
    defense: {
      en: 'No one should be forced to sacrifice a member of their own family, animal or not, for a procedure they never agreed to.',
      fr: "Personne ne devrait être forcé de sacrifier un membre de sa propre famille, animal ou pas, pour une procédure qu'il n'a jamais acceptée.",
      es: 'Nadie debería ser obligado a sacrificar a un miembro de su propia familia, animal o no, para un procedimiento que nunca aceptó.',
      pt: 'Ninguém deveria ser forçado a sacrificar um membro da própria família, animal ou não, por um procedimento que nunca aceitou.',
    },
  },
  {
    id: 52,
    facts: {
      en: "A woman told her friend's girlfriend that he had been cheating on her for months, without telling her friend first that she knew.",
      fr: "Une femme a dit à la copine de son ami qu'il la trompait depuis des mois, sans d'abord avertir son ami qu'elle le savait.",
      es: 'Una mujer le dijo a la novia de su amigo que él la había engañado durante meses, sin avisarle primero a su amigo que ella lo sabía.',
      pt: 'Uma mulher disse à namorada do amigo que ele a estava traindo há meses, sem avisar primeiro ao amigo que ela sabia.',
    },
    plaintiff: {
      en: "She went around her friend's back and blew up his relationship without ever giving him a chance to come clean himself.",
      fr: "Elle a agi dans le dos de son ami et a fait exploser sa relation sans jamais lui laisser la chance de tout avouer lui-même.",
      es: 'Actuó a espaldas de su amigo y destruyó su relación sin darle nunca la oportunidad de confesarlo él mismo.',
      pt: 'Ela agiu pelas costas do amigo e destruiu o relacionamento dele sem nunca dar a ele a chance de confessar por conta própria.',
    },
    defense: {
      en: 'Staying silent while someone is being lied to and cheated on makes you complicit in the deception.',
      fr: "Rester silencieux pendant que quelqu'un se fait mentir et tromper vous rend complice de cette tromperie.",
      es: 'Quedarse en silencio mientras le mienten y engañan a alguien te hace cómplice del engaño.',
      pt: 'Ficar em silêncio enquanto alguém está sendo enganado e traído torna você cúmplice do engano.',
    },
  },
];

export function localizeCase(c: Case, locale: Locale): LocalizedCase {
  return {
    id: c.id,
    facts: c.facts[locale],
    plaintiff: c.plaintiff[locale],
    defense: c.defense[locale],
  };
}

// The day changes at midnight US Eastern time (UTC-5), rather than midnight
// UTC: most redditors are in the US, and this avoids the case changing in
// the middle of the evening/day for that audience.
const DAY_RESET_HOUR_UTC = 5;

export const getDayIndex = (now: Date = new Date()): number => {
  const launchDate = Date.UTC(2026, 10, 28); // November 28, 2026, day one of case #1
  const shifted = new Date(now.getTime() - DAY_RESET_HOUR_UTC * 60 * 60 * 1000);
  const today = Date.UTC(shifted.getUTCFullYear(), shifted.getUTCMonth(), shifted.getUTCDate());
  const diffDays = Math.floor((today - launchDate) / (24 * 60 * 60 * 1000));
  return Math.max(0, diffDays);
};

export const getCaseForDay = (dayIndex: number): Case => {
  return CASES[dayIndex % CASES.length]!;
};
