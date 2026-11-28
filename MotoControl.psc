Algoritmo MotoControl
	
	Definir i, leve, grave, op Como Entero
	Definir estado Como Cadena
	
	leve <- 0
	grave <- 0
	
	Escribir "===== MOTOCONTROL CDA ====="
	Escribir "1. Carro"
	Escribir "2. Motocicleta"
	Leer op
	
	Si op = 1 Entonces
		i <- 1
		
		Mientras i <= 12 Hacer
			
			Segun i Hacer
				1: Escribir "Estado de las luces:"
				2: Escribir "Estado de las llantas:"
				3: Escribir "Estado de los frenos:"
				4: Escribir "Estado de la suspension:"
				5: Escribir "Estado de la direccion:"
				6: Escribir "Estado de los espejos:"
				7: Escribir "Estado de las emisiones:"
				8: Escribir "Estado del parabrisas:"
				9: Escribir "Estado de los limpiaparabrisas:"
				10: Escribir "Estado de los cinturones:"
				11: Escribir "Estado de las puertas:"
				12: Escribir "Estado del pito:"
			FinSegun
			
			Escribir "Buena, regular o mala:"
			Leer estado
			
			Si estado = "regular" Entonces
				leve <- leve + 1
			FinSi
			
			Si estado = "mala" Entonces
				grave <- grave + 1
			FinSi
			
			i <- i + 1
		FinMientras
	
		
	SiNo
		Si op = 2 Entonces
			i <- 1
			
			Mientras i <= 10 Hacer
				
				Segun i Hacer
					1: Escribir "Estado de las luces:"
					2: Escribir "Estado de las llantas:"
					3: Escribir "Estado de los frenos:"
					4: Escribir "Estado de la suspension:"
					5: Escribir "Estado de la direccion:"
					6: Escribir "Estado de los espejos:"
					7: Escribir "Estado de las emisiones:"
					8: Escribir "Estado del pito:"
					9: Escribir "Estado del velocimetro:"
					10: Escribir "Estado del chasis:"
				FinSegun
				
				Escribir "Buena, regular o mala:"
				Leer estado
				
				Si Minusculas(estado) = "regular" Entonces
					leve <- leve + 1
				FinSi
				
				Si Minusculas(estado) = "mala" Entonces
					grave <- grave + 1
				FinSi
				
				i <- i + 1
			FinMientras
			
		SiNo
			Escribir "Opcion incorrecta"
		FinSi
	FinSi
	
	Si op = 1 O op = 2 Entonces
		
		Escribir "Defectos leves: ", leve
		Escribir "Defectos graves: ", grave
		
		Si grave >= 1 O leve >= 5 Entonces
			Escribir "EL VEHICULO NO PASA"
		SiNo
			Escribir "EL VEHICULO SI PASA"
		FinSi
		
	FinSi
	
FinAlgoritmo
