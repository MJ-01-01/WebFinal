import javax.swing.*;
import java.awt.*;

public class GoCarPickupLocation extends JFrame{
	public GoCarPickupLocation() {
		//image
		ImageIcon goCarLogo = new ImageIcon("C:\\Users\\User\\Downloads\\GoCarLogo.png");
		ImageIcon locationIcon = new ImageIcon("CL\\Users\\User\\Downloads\\LocationIcon.png");
		ImageIcon goCarMaps = new ImageIcon("C:\\Users\\User\\Downloads\\GoCarMaps.png");
		ImageIcon goCarDeliveredAd = new ImageIcon("C:\\Users\\User\\Downloads\\GoCarDeliveredAd.jpg");
		
		String location[] = {"Sunway Pyramid", "Sunway Velocity", "IOI Mall", "IOI City Mall", "Pavillion Bukit Jalil", "Paviliion KL", "Mid Valley Megamall"};
		
		//main layout
		JPanel mainLayout = new JPanel(new GridLayout(6, 1, 5, 5));
		JLabel pickupLocation = new JLabel("Pickup Location", locationIcon, SwingConstants.CENTER);
		pickupLocation.setFont(new Font("Arial", Font.BOLD, 15));
		mainLayout.add(pickupLocation);
		mainLayout.add(new JButton(goCarMaps));
		JButton useCurrentLocation = new JButton("Use My Current Location");
		useCurrentLocation.setFont(new Font("SansSerif", Font.ITALIC, 15));
		mainLayout.add(useCurrentLocation);
		JComboBox jcb = new JComboBox(location);
		jcb.setFont(new Font("SansSerif", Font.BOLD, 22));
		mainLayout.add(jcb);
		JButton search = new JButton("Search");
		search.setFont(new Font("SansSerif", Font.BOLD, 40));
		search.setBackground(Color.GREEN);
		search.setForeground(Color.WHITE);
		mainLayout.add(search);
		mainLayout.add(new JLabel(goCarDeliveredAd));
		
		//GoCar
		JPanel logo = new JPanel(new BorderLayout());
		logo.add(new JLabel(goCarLogo), BorderLayout.EAST);
		
		add(logo, BorderLayout.NORTH);
		add(mainLayout);
	}
	
	public static void main(String[] args) {
		//add GoCar icon
		ImageIcon goCarLogoIcon = new ImageIcon("C:\\Users\\User\\Downloads\\GoCarLogoIcon.png");
		
		GoCarPickupLocation frame = new GoCarPickupLocation();
		frame.setIconImage(goCarLogoIcon.getImage());
		frame.setTitle("GoCar Pickup Location");
		frame.pack();
		frame.setLocationRelativeTo(null);
		frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
		frame.setVisible(true);
	}
}
