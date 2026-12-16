import java.util.*;

import java.util.*; // import utility classes (ArrayList, Map, Scanner, etc.)

import java.io.*; // import classes for file reading (BufferedReader, FileReader)

//5. The System Tester (Main)
//Cheryl
public class Main {

  // Stores all cinema room objects created from the file
  private ArrayList <CinemaRoom> allRooms = new ArrayList<> ();

  // Stores all movie shows (used for schedule and search)
    private ArrayList <Show> allShows = new ArrayList<> ();

    // Maps room type (Deluxe, Dolby Atmos, IMAX) -> list of shows in that room (used for "Browse by Cinema Room")
    private Map <String, List<Show>> roomMap = new HashMap<> ();

  // -- MAIN METHOD --

  public static void main(String[] args) {

    Scanner scan = new Scanner(System.in); // create a Scanner object to read user input from the keyboard
        Main system = new Main(); // create system object to access methods

        // Load shows and room types from text file
        system.loadShowsFromFile("movies.txt");

        // Build room map
        system.buildRoomMap();

    // -- Main Menu Loop --


    int menuChoice = 0; // stores user's menu selection

    // A do-while loop (runs until user selects Exit [4])		
    do {

      system.printMainMenu(); // display Main Menu
      menuChoice = system.getMenuChoice(scan); // read and validate choice

      switch (menuChoice) {

      case 1: // OPTION 1: View Complete Movie Schedule
        system.viewSchedule(); // call viewSchedule method
        break;

      case 2: // OPTION 2: Search Movie by Title
        system.searchMovie(scan); // call searchMovie method
        break;

      case 3: // OPTION 3: Browse by Cinema Room
        system.browseRoom(scan); // call browseRoom method
        break;

      case 4: // Exit System
        // Print thank you message
        System.out.println("Thank you for using TGV Cinema Booking System!");
                break; // break the do-while loop

            default: // Invalid input
              // Print error message
                System.out.println("ERROR: Invalid input. Please select between 1 to 4 (or ENTER to return to Main Menu).");

      }
    }

    while (menuChoice != 4); // loops until user chooses Exit

    scan.close(); // close scanner
  }

  // -- FILE LOADING --

  // Loads shows and rooms from a text file.
    // Expected format per line:
    // RoomType, MovieName, Date(DD-MM-YYYY), Hour(0-23), Minute(0-59)

    public void loadShowsFromFile(String filename) {
        try {
            BufferedReader br = new BufferedReader(new FileReader(filename)); // open file
            String line;

            while ((line = br.readLine()) != null) { // read file line-by-line
                // Split by comma
                String[] parts = line.split(","); // split CSV fields

                if (parts.length < 5) { // validate format
                    System.out.println("Invalid line (not enough fields): " + line);
                    continue;
                }

                // Extract fields
                String roomType = parts[0].trim();
                String movieName = parts[1].trim();
                String date = parts[2].trim();
                int hour = Integer.parseInt(parts[3].trim());
                int minute = Integer.parseInt(parts[4].trim());

                // Create correct room object based on roomType
                CinemaRoom room;

                switch (roomType) {

                case "Deluxe":
                    room = new DeluxeRoom();
                    break;

                case "Dolby Atmos":
                    room = new DolbyAtmosRoom();
                    break;

                case "IMAX":
                    room = new IMAXRoom();
                    break;

                default:
                    System.out.println("Unknown room type: " + roomType);
                    continue;
                }

                // Create show object
                Show show = new Show(movieName, date, hour, minute, room);

                // Store room and show in lists
                allRooms.add(room);
                allShows.add(show);
            }

            br.close(); // close file

        } catch (Exception e) { // could not read the file
          // Print error message
            System.out.println("ERROR reading file: " + e.getMessage());

          // (added) automated local fallback array system if file reader catches an exception
          System.out.println("\n[SYSTEM NOTICE]: Activating automated local array storage fallback database...\n");

          CinemaRoom roomDeluxe1 = new DeluxeRoom();
          CinemaRoom roomDolby1 = new DolbyAtmosRoom();
          CinemaRoom roomIMAX1 = new IMAXRoom();
          CinemaRoom roomDeluxe2 = new DeluxeRoom();
          CinemaRoom roomDolby2 = new DolbyAtmosRoom();
          CinemaRoom roomIMAX2 = new IMAXRoom();
          CinemaRoom roomDeluxe3 = new DeluxeRoom();
          CinemaRoom roomDolby3 = new DolbyAtmosRoom();

          Show show1 = new Show("The Odyssey", "29-09-2026", 14, 30, roomDeluxe1);
          Show show2 = new Show("Dear You", "30-09-2026", 17, 45, roomDolby1);
          Show show3 = new Show("Obsession (2026)", "30-09-2026", 15, 15, roomIMAX1);
          Show show4 = new Show("Spider-Man: Brand New Day", "30-09-2026", 10, 00, roomDeluxe2);
          Show show5 = new Show("Minions 3: Minions & Monsters", "30-09-2026", 20, 45, roomDolby2);
          Show show6 = new Show("(Live Action) Moana", "30-09-2026", 13, 05, roomIMAX2);
          Show show7 = new Show("The Odyssey", "30-09-2026", 16, 30, roomDeluxe3);
          Show show8 = new Show("Minions 3: Minions & Monsters", "30-09-2026", 18, 45, roomDolby3);

          allRooms.addAll(Arrays.asList(roomDeluxe1, roomDolby1, roomIMAX1, roomDeluxe2, roomDolby2, roomIMAX2, roomDeluxe3, roomDolby3));
          allShows.addAll(Arrays.asList(show1, show2, show3, show4, show5, show6, show7, show8));
        }
    }

    // Builds map from room type to list of shows (for browseRoom)
    public void buildRoomMap() {
        roomMap.clear(); // reset map

        for (Show s : allShows) {
            String type = s.getRoom().getRoomType(); // get room type
            roomMap.putIfAbsent(type, new ArrayList<>()); // create list if missing
            roomMap.get(type).add(s); // add show to correct room list
        }
    }

    // -- MAIN MENU --

    // Prints the main menu
  public void printMainMenu() {
    System.out.println("\n--------------------------------------");
    System.out.println("              TGV Cinema              ");
    System.out.println("--------------------------------------");
    // Prints welcome message
    System.out.println("\nWelcome to TGV Cinema Booking System!\n");
    // Allow user to choose a search option to book a Movie Ticket
    System.out.println("1. View Complete Movie Schedule");
    System.out.println("2. Search Movie by Title");
    System.out.println("3. Browse by Cinema Room");
    System.out.println("4. Exit");
    System.out.println("--------------------------------------");
    System.out.print("\nSelect an Option [1-4]: ");
  }

  // Reads and validates main menu choice
    public int getMenuChoice(Scanner scan) {

        while (true) {

          // Read user input as a string
            String input = scan.nextLine().trim(); // .trim() to eliminate extra spaces

            try {
                return Integer.parseInt(input); // convert to integer
            } catch (NumberFormatException e) { // input is not a number
              // Print error message
                System.out.println("ERROR: Invalid Input. Please select between [1-4] (or ENTER to return to Main Menu).");
                // Ask user for input again
                System.out.print("\nSelect an Option [1-4]: ");
            }
        }
    }

  // -- ROOM TYPE SELECTION MENU --

    // Prints the room type selection menu
  public void printRoomMenu() {
    System.out.println("\n--------------------------------------");
      System.out.println("Cinema Room Selection:");
      System.out.println("--------------------------------------");
      System.out.println("1. Deluxe Room");
      System.out.println("2. Dolby Atmos Room");
      System.out.println("3. IMAX Room");
      System.out.println("4. Exit");
      System.out.println("--------------------------------------");
      System.out.print("\nSelect a Cinema Room [1-4]: ");
  }

  // Reads integer safely (used for room selection)
    public int getInt(Scanner scan) {
        while (true) {
          // Read user input as a string
            String input = scan.nextLine().trim(); // .trim() to eliminate extra spaces
            if (input.isEmpty()) {
              // If pressed ENTER (empty input), ask for confirmation before returning to Main Menu
              if (confirmReturn(scan)) {
                return 0; // return to main menu
              }
              else {
                // Ask the user for input again
                System.out.print("\nSelect a Cinema Room [1-4]:");
                continue;
              }
            }
            try {
                return Integer.parseInt(input);
            } catch (NumberFormatException e) { // user input is not a number
              // Print error message
                System.out.println("ERROR: Please enter a valid number.");
                // Ask the user for input again
                System.out.print("\nSelect a Cinema Room [1-4]:");
            }
        }
    }

    // -- OPTION 1: VIEW COMPLETE MOVIE SCHEDULE --

    // -- METHOD: viewSchedule --

    // Print a header and call the method printShowTable()
    public void viewSchedule () {
    System.out.println("======================== COMPLETE MOVIE SCHEDULE ========================");
    printShowTable(allShows, "Available Movies", true); // print all shows
    System.out.println("=========================================================================");
    }

    // -- OPTION 2: SEARCH BY MOVIE TITLE --

    public void searchMovie(Scanner scan) {

      boolean backToMain = false; // flag to exit search menu

    // An inner while loop that allows user to perform multiple searches without returning to the Main Menu
    while (true) {

      System.out.print("\nSearch Movie Title (or ENTER to return to Main Menu): ");
      // Read user input as a string, and convert to lowercase for case-sensitive comparison
      String searchTitle = scan.nextLine().trim().toLowerCase(); // .trim() to eliminate extra spaces & .toLowerCase() to 

      // If pressed ENTER (empty input), ask for confirmation before returning to Main Menu
      if (searchTitle.isEmpty()) {
        if (confirmReturn(scan)) {
          backToMain = true; // set flag to exit the search loop
          break; // break the inner while loop
        }
        continue;
      }

      // Perform the search: iterate over allShows and collect matches
      System.out.println("\n================================= SEARCH RESULTS =================================\n");
      // Store matching shows in a temporary list for later booking
      ArrayList<Show> matchingShows = new ArrayList<>();

      // Search through all shows
      for (Show s : allShows) {
        if (s.getMovieName().toLowerCase().contains(searchTitle)) {
          // Print match results
          System.out.println("- " + s.toString());
          matchingShows.add(s); // add to list for possible booking
        }
      }

      if (matchingShows.isEmpty()) { // no show found matching the searchTtile
        // Print error message
        System.out.println("ERROR: No movies found matching " + searchTitle);
        System.out.println("==================================================================================");
      }
      else { // Found matching, ask user if they wants to book a ticket for the listed movies
        System.out.println("==================================================================================");
        System.out.print("\nDo you want to book one of these shows? [Y/N] (or ENTER to skip): ");

        // Read user input as a string and capitalize
        String bookChoice = scan.nextLine().trim().toUpperCase(); // .trim() to eliminate extra spaces

        // User choose to book
        if(bookChoice.equals("Y") ) {
          // Let user select a show from the matching list
          Show selectedShow = chooseShow(scan, matchingShows.toArray(new Show[0]));

          if (selectedShow != null) {
            // Proceed to the booking process
            boolean result = bookShow(selectedShow, scan);

            if (!result) { // booking returns false
              return; // returns to Main Menu
            }
          }
        }

        // User choose NOT to book
        else if (bookChoice.equals("N")) {

          while (true) {

            // Ask user if they want to search another movie
            System.out.print("\nDo you want to search another movie? [Y/N]: ");
            String searchAgain = scan.nextLine().trim().toUpperCase();

            // User choose NO or pressed ENTER
            if (searchAgain.equals("N") || searchAgain.isEmpty()) {
              backToMain = true;
              break; // exit while loop, return to main menu
            }

            // User choose YES
            else if (searchAgain.equals("Y")) {
              // Continue search loop
              break;
            }

            else {
              // Print error message
              System.out.println("ERROR: Invalid input. Please enter Y or N.");
            }
          }
        }
      }
    }

    /* 
     * If backToMain became true => user confirmed return,
     * break case 2 and return to Main Menu
     */
    if (backToMain) {
      return; // exit outer search loop
    }
    }

  // -- OPTION 3: BROWSE BY CINEMA ROOM --

    public void browseRoom (Scanner scan) {

      // Loop allows user to browse multiple rooms until they choose to return
      while (true) {

            printRoomMenu(); // display room selection menu
            int choice = getInt(scan); // read user input safely

            // User confirmed to return
            if (choice == 0) {
              return; // returns to main menu
            }

            // Convert numeric choice into room type string
            String roomType = switch (choice) {
                case 1 -> "Deluxe";
                case 2 -> "Dolby Atmos";
                case 3 -> "IMAX";
                case 4 -> null; // exit browse room
                default -> { // invalid input
                  // Print error message
                    System.out.println("ERROR: Invalid input. Please select between 1 to 4 (or ENTER to return to Main Menu).");
                    yield null;
                }
            };

            // User selected option 4
            if (roomType == null) {
                return; // exit browseRoom
            }

            // Retrieve list of shows for the selected room type
            List<Show> shows = roomMap.get(roomType);

            // If no shows exist for that room type
            if (shows == null || shows.isEmpty()) {
              // Print error message
                System.out.println("ERROR: No shows available for " + roomType + " room.");
                continue; // return to room selection menu
            }

            // Allow user to choose a show from the list
            Show selected = chooseShow(scan, shows.toArray(new Show[0]));

            // If user selected a show
            if (selected != null) {
                boolean bookingResult = bookShow(selected, scan); // proceed to booking process
                // If bookingResult is false
                if (!bookingResult) {
                    return; // user cancelled, return to main menu
                }
            }
        }
    }

    // -- BOOKING PROCESS --

  /*
   * Handles the complete booking process for a selected Movie:
   * 		- display seats
   * 		- selects seat
   * 		- selects ticket type
   * 		- prints receipt
   * 		- asks if user wants to book another ticket for the same show
   */

  public static boolean bookShow(Show show, Scanner scan) {
    // Get the room associated with the show
    CinemaRoom room = show.getRoom();

    // -- DISPLAY AVAILABLE SEATS --
    room.displaySeats(); // prints seat layout with 'X' for booked

    // -- SEAT SELECTION MENU --

    System.out.println("\n-----------------------------------------------------------------------------------------");

    String seatNumber = ""; // stores selected seat
    boolean backToMain = false; // flag for cancellation

    // Seat Selection loop
    while(true) {

      System.out.print("Enter seat number [e.g. A01] (or ENTER to return to Main Menu): ");
      // Read user input
      seatNumber = scan.nextLine().trim(); // .trim() to eliminate extra spaces

      // If user pressed ENTER, ask for confirmation before returning
      if (seatNumber.isEmpty()) {
        if (confirmReturn(scan)) {
          backToMain = true; // user wants to exit
          break; // exit seat selection loop
        }
        else {
          continue; // stay in seat selection
        }
      }

      // Book the seat
      if (room.bookSeat(seatNumber)) {
        break; // seat booked, exit loop
      }
      // print error message if seat is invalid or being booked
      System.out.println("ERROR: Invalid seat or seat already booked. Please try again.\n");
    }

    // If user choose to return, cancel the whole booking
    if (backToMain) {
      return false; // user cancelled, returns to Main Menu
    }

    // -- TICKET TYPE SELCTION MENU --

    Ticket ticket = null; // stores the created ticket
    backToMain = false; // reset flag

    while (true) {

      System.out.println("\n--------------------------------------");
      System.out.println("Ticket Type Selection:");
      System.out.println("--------------------------------------");
      System.out.println("1. Standard Ticket");
      System.out.println("2. Student Ticket (20% Discount)");
      System.out.println("--------------------------------------");
      System.out.print("Select Ticket Type [1-2] (or ENTER to return to search another movie): ");

      // Read user input as a string
      String ticketInput = scan.nextLine().trim(); // .trim() to eliminate extra spaces

      // If user pressed ENTER, ask for confirmation before returning
      if (ticketInput.isEmpty()) {
        if (confirmReturn(scan)) {
          backToMain = true;
          break;
        }
        else {
          continue;
        }
      }

      int ticketType = 0;

      // try to parse the input as an integer
      try {
        ticketType = Integer.parseInt(ticketInput); // convert ticket type input to integer
      } catch (NumberFormatException e) { // user input is not a number
        // print error message
        System.out.println("ERROR: Invalid Ticket Type. Please enter a number.");
        continue; // ask user to enter ticket type again
      }

      //STANDARD TICKET
      if (ticketType == 1) {
        ticket = new Ticket(seatNumber, show); // create a standard ticket
        break;
      }

      //STUDENT TICKET
      else if (ticketType == 2) {
        // Ask for student status
        System.out.print("Are you a student [Y/N]: ");
        // Read user input as a string
        String studentInput = scan.nextLine().trim().toUpperCase(); // .trim() to eliminate extra spaces

        if (studentInput.equals("Y")) {
          ticket = new StudentTicket(seatNumber, show, true); // create a student ticket and apply student discount
          break; // proceed to receipt
        }
        else if (studentInput.equals("N")) {
          // Print error message
          System.out.println("ERROR: Cannot apply student discount.");
          continue; // back to ticket type selection
        }
        else {
          // Print error message
          System.out.println("ERROR: Invalid Input. Please enter Y or N.");
        }
      }
      else {
        // print error message
        System.out.println("ERROR: Invalid Ticket Type. Please select between 1 and 2 (or ENTER to return to Main Menu).");
      }
    }

    // If user cancelled during ticket selection, return false
    if (backToMain) {
      return false; // user cancelled, return to Main Menu 
    }

    // -- PRINT RECEIPT --

    ticket.printReceipt(show); // a receipt includes show details and price
    System.out.println("Ticket booked successfully!");

    // -- BOOK ANOTHER TICKET --

    while (true) {

      backToMain = false; // reset flag

      System.out.print("Do you want to book another ticket for the same movie? [Y/N]: ");
      // Read user input as string and capitalize
      String choice = scan.nextLine().toUpperCase().trim(); // .trim() to eliminate extra spaces

      // If user pressed ENTER, ask for confirmation before returning
      if (choice.isEmpty()) {
        if (confirmReturn(scan)) {
          return false; // go back to Main Menu
        }
        else {
          continue;
        }
      }

      if (choice.equals("Y")) {
        // Call bookShow again to book another ticket for the same show
        bookShow(show, scan);
        return true; // exit the current bookShow call
      }
      else if (choice.equals("N")) {
        return false; // booking successful, user does not want to book another ticket
      }
      else {
        // Print error message
        System.out.println("ERROR: Invalid input. Please enter Y or N.");
      }	
    }
  }

  // -- METHOD: chooseShow --

  public static Show chooseShow(Scanner scan, Show... shows) {

    if (shows == null) {
      // Print error message
      System.out.println("ERROR: No shows available.");
      return null;
    }

    // Convert array to a list to use printShowTable()
    List<Show> showList = Arrays.asList(shows);

    while (true) {

      // Print table with numbering
      printShowTable(showList, "Available Movies", true);
      System.out.println("-------------------------------------------------------------------------");

      // Prompt for selection
      System.out.print("\nSelect a Movie [enter the number] or " + (shows.length + 1) + " to go back: ");
      // Read user input as string
      String input = scan.nextLine().trim(); // .trim() to eliminate extra spaces
      int choice = 0;
      try {
        choice = Integer.parseInt(input);
      } catch (NumberFormatException e) {
        // Print error message
        System.out.println("ERROR: Invalid input. Please enter a number.");
        continue;
      }

      if (choice >= 1 && choice <= shows.length) {
        return shows[choice - 1]; // return the selected show
      }
      else if (choice == shows.length + 1) {
        return null; // go back to Main Menu
      }
      else {
        // Print error message
        System.out.println("ERROR: Invalid selection. Please try again.");
      }
    }
  }

  // -- METHOD: confirmReturn --

  /*
   * Asks the user to confirm if they really want to return to the main menu.
   * Scan the Scanner object for user input
   * 	returns true if they confirm (Y),
   * 	returns false otherwise.
   */

  public static boolean confirmReturn(Scanner scan) {
    while (true) {
      System.out.print("\nAre you sure you want to return? [Y/N]: ");
      // Read user input as string and capitalize
      String input = scan.nextLine().trim().toUpperCase(); // .trim() to eliminate extra spaces
      if (input.equals("Y") ) {
        System.out.println("Returning...");
        return true; // user confirmed
      }
      else if (input.equals("N") ) {
        return false; // user cancelled the return
      }
      else {
        // Print error message
        System.out.println("ERROR: Invalid input. Please enter Y or N.");
      }
    }
  }

  // -- METHOD: printShowTable --

  public static void printShowTable(List<Show> shows, String headerTitle, boolean numbered) {
    // If list is empty, print a message and return
    if (shows.isEmpty()) {
      System.out.println("No shows to display.");
      return;
    }

    // Determine the maximum width needed for the movie title column
    int titleWidth = 30; // minimum width

    // Build format strings
    // left-aligned
    String titleFormat = "%-" + titleWidth + "s";
    String dateFormat = "%-12s";
    String timeFormat = "%-8s";
    String roomFormat = "%-15s";

    // Add an index column
    String fullFormat = "%-4s" + titleFormat + " " + dateFormat + " " + timeFormat + " " + roomFormat;

    int totalWidth = 4 + 1 + titleWidth + 1 + 12 + 1 + 8 + 1 + 15;

    // Print header
    System.out.println("\n" + headerTitle);
    System.out.println("-".repeat(totalWidth));

    // Print column headers
    Object [] headers = {"No.", "Movie Title", "Date", "Time", "Cinema Room"};
      System.out.printf(fullFormat + "%n", headers);

    // Print underline
    System.out.println("-".repeat(totalWidth));

    // Print each show as a row
    int index = 1;
    for (Show s : shows) {
      System.out.printf(fullFormat + "%n", index ++, s.getMovieName(), s.getDate(), s.getTimeString(), s.getRoom().getRoomType());
    }
  }
}

//1. The Core Architect (Show & CinemaRoom)
//Hok Mun

public class Show {
  // Attributes
  private String movieName;
  private String date; // Format: DD-MM-YYYY
  private int hour; // Format (Universal 24-hour): 0 to 23
  private int minute; // Format: 0 to 59
  private CinemaRoom room; // Aggregation

  // Static Polymorphism (Method Overloading)
  // Overloading: Default Constructor
  public Show() {
    this.movieName = "Unknown Movie";
    this.date = "01-01-2026";
    this.hour = 0;
    this.minute = 0;
    this.room = new CinemaRoom(); // Initialize to prevent exceptions
  }

  // Overloading: Constructor with parameters
  public Show(String movieName, String date, int hour, int minute, CinemaRoom room) {
    setMovieName(movieName);
    setDate(date);
    setHour(hour);
    setMinute(minute);
    setRoom(room);
  }

  // Setters and Getters
  public String getMovieName() {
    return movieName;
  }

  public void setMovieName(String movieName) {
    // Validation: movie name cannot be null or empty
    if (movieName == null || movieName.trim().isEmpty()) {
      throw new IllegalArgumentException("Movie name cannot be null or empty.");
    } else {
      this.movieName = movieName;
    }
  }

  public String getDate() {
    return date;
  }

  public void setDate(String date) {
    // Validation: date format (DD-MM-YYYY)
    if (date == null || !date.matches("\\d{2}-\\d{2}-\\d{4}")) {
      throw new IllegalArgumentException("Invalid date format. Please use DD-MM-YYYY .");
    } else {
      this.date = date;
    }
  }

  public int getHour() {
    return hour;
  }

  public void setHour(int hour) {
    // Validation: hour must be between 0 to 23
    if (hour < 0 || hour > 23) {
      throw new IllegalArgumentException("Hour must be between 00 and 23.");
    } else {
      this.hour = hour;
    }
  }

  public int getMinute() {
    return minute;
  }

  public void setMinute(int minute) {
    // Validation: minute must be between 0 and 59
    if (minute < 0 || minute > 59) {
      throw new IllegalArgumentException("Minute must be between 00 and 59.");
    } else {
      this.minute = minute;
    }
  }

  public CinemaRoom getRoom() {
    return room;
  }

  public void setRoom(CinemaRoom room) {
    // Validation: room cannot be null
    if (room == null) {
      throw new IllegalArgumentException("Cinema Room cannot be null.");
    } else {
      this.room = room;
    }
  }

  public String getTimeString() {
    String hourStr = "";
    if (this.hour < 10) {
      hourStr = "0" + this.hour;
    } else {
      hourStr = "" + this.hour;
    }

    String minuteStr = "";
    if (this.minute < 10) {
      minuteStr = "0" + this.minute;
    } else {
      minuteStr = "" + this.minute;
    }

    return hourStr + ":" + minuteStr;
  }

  // Dynamic Polymorphism: Overriding toString()
  @Override
  public String toString() {
    return movieName + " | Date: " + date + " | Time: " + getTimeString() + " | " + room.getRoomType() + " Room";
  }
}

public class CinemaRoom {
  // Attributes
  private String roomType;
  private double basePrice;
  private double surcharge;
  private ArrayList<String> bookedSeats;

  // Static Polymorphism (Method Overloading)
  // Overloading: Default Constructor
  public CinemaRoom() {
    this.roomType = "Invalid";
    this.basePrice = 0.0;
    this.surcharge = 0.0;
    this.bookedSeats = new ArrayList<String>();
  }

  // Overloading: Constructor with parameters
  public CinemaRoom(String roomType, double basePrice, double surcharge) {
    setRoomType(roomType);
    setBasePrice(basePrice);
    setSurcharge(surcharge);
    this.bookedSeats = new ArrayList<String>(); // Initialise list container
  }

  // Setters & Getters
  public String getRoomType() {
    return roomType;
  }

  public void setRoomType(String roomType) {
    // Validation: room type cannot be empty or null
    if (roomType == null || roomType.trim().isEmpty()) {
      throw new IllegalArgumentException("Room type cannot be empty or null.");
    } else {
      this.roomType = roomType;
    }
  }

  public double getBasePrice() {
    return basePrice;
  }

  public void setBasePrice(double basePrice) {
    // Validation: prices of ticket cannot be negative
    if (basePrice < 0.0) {
      throw new IllegalArgumentException("Base price cannot be negative.");
    } else {
      this.basePrice = basePrice;
    }
  }

  public double getSurcharge() {
    return this.surcharge;
  }

  public void setSurcharge(double surcharge) {
    // Validation: surcharge cannot be negative
    if (surcharge < 0.0) {
      throw new IllegalArgumentException("Surcharge cannot be negative.");
    } else {
      this.surcharge = surcharge;
    }
  }

  public ArrayList<String> getBookedSeats() {
    return bookedSeats;
  }

  public void setBookedSeats(ArrayList<String> bookedSeats) {
    // Validation: booked seats cannot be empty/null
    if (bookedSeats == null) {
      throw new IllegalArgumentException("Booked seats list cannot be null.");
    } else {
      this.bookedSeats = bookedSeats;
    }
  }

  // Dynamic Polymorphism: Overriding toString()
  @Override
  public String toString() {
    return roomType + " Room (RM " + basePrice + " + RM " + surcharge + ")";
  }

  // Validation: Ensures input is between A1 and H15
  public boolean isValidSeat(String seatCode) {
    /*
     * Check if seatCode is null or length is not equal to 3 (e.g. A01, H15). A1 or
     * A001 not accepted since invalid seatCode. For purpose of robust program,
     * strictly input with the displayed available seats, failure to do so results
     * in input error.
     */
    if (seatCode == null || seatCode.length() != 3) {
      return false;
    }

    // First letter must be in capital (row)
    char row = seatCode.toUpperCase().charAt(0);
    int col;

    // Separate first letter from the rest (column)
    try {
      col = Integer.parseInt(seatCode.substring(1));
    } catch (NumberFormatException e) {
      return false;
    }

    // Only return the value if seat is valid (A1 to H15)
    return (row >= 'A' && row <= 'H' && col >= 1 && col <= 15);
  }

  // Logic to book a seat (checks for duplicates)
  public boolean bookSeat(String seatCode) {
    // First letter must be capital (row)
    String formattedSeat = seatCode.toUpperCase();
    // Checks for duplicates
    if (!isValidSeat(formattedSeat) || bookedSeats.contains(formattedSeat))
      return false;
    else {
      bookedSeats.add(formattedSeat);
      return true;
    }
  }

  // Logic to print [AVAILABLE] and [OCCUPIED] grid
  public void displaySeats() {
    /*
     * Prints roomType in uppercase. Just like inside TGV application, we want to
     * show the where the screen will be located at, so the user can have a better
     * idea of where the seats are located, just like in real life.
     */
    System.out.println("                                  |  " + roomType.toUpperCase() + " SCREEN  |");
    System.out.println();
    System.out.println();
    System.out.println();
    /*
     * Predefined rows (in string) and columns Rows (A-H) and Columns (1-15)
     */
    char[] rows = { 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H' };
    int maxCols = 15;

    // Nested for-loop to print the grid
    for (int i = 0; i < rows.length; i++) {
      for (int col = 1; col <= maxCols; col++) {
        String currentSeat;

        /*
         * If column number is less than 10, a '0' is added to the front, so it looks
         * something like [A01] instead of [A1] (improve uniformity and looks neat).
         */
        if (col < 10) {
          currentSeat = rows[i] + "0" + String.valueOf(col);
        } else {
          currentSeat = rows[i] + String.valueOf(col);
        }

        // Prints [X X] if seat is occupied
        if (bookedSeats.contains(currentSeat)) {
          System.out.print("[X X] ");
        } else {
          System.out.print("[" + currentSeat + "] ");
        }
      }
      // Prints a blank space (new line)
      System.out.println();
    }
    // Prints a line to separate class CinemaRoom output from the rest.
    System.out
        .println("-----------------------------------------------------------------------------------------\n");
  }
}

//2. The Inheritance Specialist (Child Rooms)
//Ten Long
// Inheritance to CinemaRoom
public class DeluxeRoom extends CinemaRoom {

  // Constructor for DeluxeRoom
  // Static Polymorphism (Method Overloading)
  // Overloading: Default Constructor
  public DeluxeRoom() {
    super("Deluxe", 25.00, 0.20); // Call the parent class constructor, and pass value directly
  }

  // Overloading: Constructor with parameters
  public DeluxeRoom(String roomType, double basePrice, double surcharge) {
    super(roomType, basePrice, surcharge);
  }
}

// Inheritance to CinemaRoom
public class DolbyAtmosRoom extends CinemaRoom {

  // Constructor for DolbyAtmosRoom
  // Static Polymorphism (Method Overloading)
  // Overloading: Default Constructor
  public DolbyAtmosRoom() {
    super("Dolby Atmos", 30.00, 0.35); // Call the parent class constructor, and pass value directly
  }

  // Overloading: Constructor with parameters
  public DolbyAtmosRoom(String roomType, double basePrice, double surcharge) {
    super(roomType, basePrice, surcharge);
  }
}

//Inheritance to CinemaRoom
public class IMAXRoom extends CinemaRoom {

  // Constructor for IMAXRoom
  // Static Polymorphism (Method Overloading)
  // Overloading: Default Constructor
  public IMAXRoom() {
    super("IMAX", 35.00, 0.50); // Call the parent class constructor, and pass value directly
  }

  // Overloading: Constructor with parameters
  public IMAXRoom(String roomType, double basePrice, double surcharge) {
    super(roomType, basePrice, surcharge);
  }
}

//3. The Base Logic Engineer (Standard Ticket)
//Jian Xiang
public class Ticket {
  // Attributes
  private Show show; // Defines the Aggregation relationship
  private String seatNumber;
  private static int ticketCounter = 0; // As a receipt ID, number of successful orders made

  // Static Polymorphism (Method Overloading)
  // Overloading: Default Constructor
  public Ticket() {
    this.seatNumber = "XXX";
    this.show = new Show();
    ticketCounter++;

  }

  // Overloading: Constructor with parameters
  public Ticket(String seatNumber, Show show) {
    setSeatNumber(seatNumber);
    setShow(show);
    ticketCounter++;
  }

  // Getters
  public static int getTicketCounter() {
    return ticketCounter;
  }

  public String getSeatNumber() {
    return seatNumber;
  }

  public void setSeatNumber(String seatNumber) {
    if (seatNumber == null || seatNumber.trim().isEmpty()) {
      throw new IllegalArgumentException("Seat number cannot be null or empty");
    } else {
      this.seatNumber = seatNumber;
    }
  }

  public Show getShow() {
    return show;
  }

  public void setShow(Show show) {
    if (show == null) {
      throw new IllegalArgumentException("Show cannot be null");
    } else {
      this.show = show;
    }
  }

  // Method to calculate ticket price
  public double calculateTicketPrice() {
    return this.show.getRoom().getBasePrice() + this.show.getRoom().getSurcharge();
  }

  // Dynamic Polymorphism: Overriding toString()
  @Override
  public String toString() {
    return "Ticket #" + ticketCounter + " [Seat: " + this.seatNumber.toUpperCase() + " | Room: "
        + this.show.getRoom().getRoomType() + "]";
  }

  // Method to print receipt
  public void printReceipt(Show show) {
    double totalPrice = calculateTicketPrice();

    System.out.println("\n================================================================");
    System.out.println("                      STANDARD TGV RECEIPT                    ");
    System.out.println("================================================================");
    System.out.println("Receipt ID  :     #" + ticketCounter);
    System.out.println("Movie Name  :     " + show.getMovieName());
    System.out.println("Show Date   :     " + show.getDate());
    System.out.println("Show Time   :     " + show.getTimeString());
    System.out.println("Room Type   :     " + show.getRoom().getRoomType());
    System.out.println("Seat Number :     " + seatNumber.toUpperCase());
    System.out.printf("Base Price  :     RM %.2f", show.getRoom().getBasePrice());
    System.out.printf("\nSurcharge   :     RM  %.2f", show.getRoom().getSurcharge());
    System.out.println("\nDiscount    : (-) RM  0.00");
    System.out.printf("Final Price :     RM %.2f", totalPrice);
    System.out.println("\n----------------------------------------------------------------");
    System.out.printf("Total Paid  :    RM %.2f", totalPrice);
    System.out.println("\n================================================================\n");
  }
}


//4. The Advanced Logic Engineer (Student Ticket)
//Nigel Chua
public class StudentTicket extends Ticket {
  // Attributes
  private boolean isStudent; // Abandoned Student ID because user's ID length can very, and can fake ID
  private static final double DISCOUNT = 0.20; // 20% discount for students

  // Static Polymorphism (Method Overloading)
  // Overloading: Default Constructor
  public StudentTicket() {
    super();
    this.isStudent = true;
  }

  // Overloading: Constructor with parameters
  public StudentTicket(String seatNumber, Show show, boolean isStudent) {
    super(seatNumber, show); // call parent class constructor
    setIsStudent(isStudent);
  }

  // Setter and Getter
  public boolean getIsStudent() {
    return isStudent;
  }

  public void setIsStudent(boolean isStudent) {
    if (!isStudent) {
      throw new IllegalArgumentException("No Student Ticket if student status is false.");
    } else {
      this.isStudent = isStudent;
    }
  }

  // Pricing rule for discount price
  // Dynamic Polymorphism: Override calculateTicketPrice() method from Ticket
  // class
  @Override
  public double calculateTicketPrice() {
    return super.calculateTicketPrice() * (1.0 - DISCOUNT);
  }

  // Dynamic Polymorphism: Override toString() method from Ticket class
  @Override
  public String toString() {
    return super.toString() + "(Student Verified [20% OFF])";
  }

  // Static Polymorphism: Method Overloading
  // Dynamic Polymorphism: Method Overriding from Ticket class
  @Override
  public void printReceipt(Show show) {
    printReceipt(show, "Applied 20% Education Discount");
  }

  // Dynamic Polymorphism: Override receipt to student status and discount rate
  // Applies the discount of 20%
  public void printReceipt(Show show, String message) {
    double standardPrice = super.calculateTicketPrice();
    double totalPrice = this.calculateTicketPrice();
    double savings = standardPrice * DISCOUNT;

    System.out.println("\n================================================================");
    System.out.println("                      STUDENT TGV RECEIPT                       ");
    System.out.println("================================================================");
    System.out.println("Receipt ID      :     #" + getTicketCounter());
    System.out.println("Message         :     " + message);
    System.out.println("Student Status  :     Verified (Show Student ID Card to staff)");
    System.out.println("Movie Name      :     " + show.getMovieName());
    System.out.println("Show Date       :     " + show.getDate());
    System.out.println("Show Time       :     " + show.getTimeString());
    System.out.println("Room Type       :     " + getShow().getRoom().getRoomType());
    System.out.println("Seat Number     :     " + getSeatNumber().toUpperCase());
    System.out.printf("Base Price      :     RM %.2f", show.getRoom().getBasePrice());
    System.out.printf("\nSurcharge       :     RM  %.2f", show.getRoom().getSurcharge());
    System.out.printf("\nDiscount        : (-) RM  %.2f   [20%% OFF]", savings);
    System.out.printf("\nFinal Price     :     RM %.2f", totalPrice);
    System.out.println("\n----------------------------------------------------------------");
    System.out.printf("Total Paid      :     RM %.2f", totalPrice);
    System.out.println("\n================================================================\n");
  }
}